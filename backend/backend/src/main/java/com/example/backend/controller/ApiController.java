package com.example.backend.controller;


import com.example.backend.dto.*;
import org.springframework.web.bind.annotation.*;
import com.example.backend.service.Api;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="http://localhost:5173")

public class ApiController {

    private final Api api;
    public ApiController(Api api) {
        this.api = api;
    }

    @PostMapping("/folder")
    public String submit(@RequestBody FolderReq request){
        System.out.println("I received a request");

        return "Yay, I seem to be working..";
    }


}
