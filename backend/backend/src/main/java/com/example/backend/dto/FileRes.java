package com.example.backend.dto;

public record FileRes(
        String name,
        String path,
        String input,
        String terminalCommand
) {

}
