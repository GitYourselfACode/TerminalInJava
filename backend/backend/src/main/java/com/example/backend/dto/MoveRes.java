package com.example.backend.dto;

public record MoveRes (
        String currPath,
        String toPath,
        String name,
        String terminalCommand
) {

}
