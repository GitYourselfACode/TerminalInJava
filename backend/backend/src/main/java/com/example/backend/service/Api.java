package com.example.backend.service;

import org.springframework.stereotype.Service;
import com.example.backend.dto.*;

@Service
public class Api {

    public FileRes processFile(FileReq request) { //Or return as a FileRes and format in TSX?
        String terminalCommand = (request.getInput() == null) ? "touch " : "cat -> ";
        return new FileRes(
                request.getName(), request.getPath(),
                request.getInput(), terminalCommand
        );
    }

    public FolderRes processFolder(FolderReq request) {
        String terminalCommand = "mkdir ";
        return new FolderRes(
                request.getName(), request.getPath(),
                terminalCommand
        );
    }

    public MoveRes processMove(MoveReq request) {
        String terminalCommand = "mv ";
        return new MoveRes(
                request.getName(), request.getToPath(),
                request.getCurrPath(), terminalCommand
        );
    }

}

