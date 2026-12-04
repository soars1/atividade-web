package com.example.todo_list.dto;

import java.time.LocalDateTime;

import com.example.todo_list.model.Tarefa;

public class TarefaResponseDTO {
    public Long id;
    public String texto;
    public LocalDateTime dataCriacao;

    public TarefaResponseDTO(Tarefa t) {
        this.id = t.getId();
        this.texto = t.getTexto();
        this.dataCriacao = t.getCreatedAt();
    }
}