package com.example.backend.controller;


import com.example.backend.DTO.FormData;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins="http://localhost:5173")

public class FormController {

    @PostMapping("/submit")
    public String submit(@RequestBody FormData data){
        System.out.println(data.getContent());

        return "Yay, I seem to be working..";
    }


}
