package com.example.backend.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api") 
public class TestTheController {
    @GetMapping("/theTest")
    public String theTest() {
        return "I am now working to some extent";
    }
}