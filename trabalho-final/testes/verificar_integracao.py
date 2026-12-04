#!/usr/bin/env python3
"""Teste de integração do TechPoint com o backend do professor. Requer Python 3 e servidor ativo."""
import json
import os
import sys
import urllib.error
import urllib.request

BASE = os.getenv("TECHPOINT_BASE_URL", "http://localhost:8080").rstrip("/")

def request(path, method="GET", payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        BASE + path, data=data, method=method,
        headers={"Content-Type": "application/json; charset=UTF-8"} if data is not None else {},
    )
    with urllib.request.urlopen(req, timeout=10) as response:
        body = response.read()
        return response.status, json.loads(body.decode("utf-8")) if body and response.headers.get_content_type() == "application/json" else body.decode("utf-8")

def main():
    created_id = None
    try:
        for path, expected in [("/", "TechPoint"), ("/servicos.html", "Serviços"),
                               ("/preferencias.html", "Paleta"), ("/tarefas.html", "tarefas"),
                               ("/css/estilos.css", "--destaque"), ("/js/tarefas.js", "$.ajax")]:
            status, body = request(path)
            assert status == 200 and expected.lower() in body.lower(), f"Falha no recurso {path}"
            print(f"OK: GET {path}")
        status, tasks = request("/tarefas")
        assert status == 200 and isinstance(tasks, list), "GET /tarefas deve retornar uma lista"
        print("OK: GET /tarefas")
        status, created = request("/tarefas", "POST", {"texto": "Teste integração TechPoint"})
        assert status in (200, 201) and created.get("id") is not None
        created_id = created["id"]
        print("OK: POST /tarefas (ID {})".format(created_id))
        _, tasks = request("/tarefas")
        assert any(t.get("id") == created_id for t in tasks), "Tarefa não apareceu na listagem"
        status, updated = request(f"/tarefas/{created_id}", "PUT", {"texto": "Teste atualizado TechPoint"})
        assert status == 200 and updated.get("texto") == "Teste atualizado TechPoint"
        print("OK: PUT /tarefas/{id}")
        request(f"/tarefas/{created_id}", "DELETE")
        created_id = None
        print("OK: DELETE /tarefas/{id}")
        print("\nINTEGRAÇÃO APROVADA: frontend servido e CRUD de tarefas respondeu.")
    except (AssertionError, urllib.error.URLError, ValueError, KeyError) as exc:
        print("\nFALHA NA INTEGRAÇÃO:", exc, file=sys.stderr)
        sys.exit(1)
    finally:
        if created_id is not None:
            try:
                request(f"/tarefas/{created_id}", "DELETE")
            except Exception:
                print("Aviso: remova manualmente a tarefa de teste ID", created_id, file=sys.stderr)

if __name__ == "__main__":
    main()
