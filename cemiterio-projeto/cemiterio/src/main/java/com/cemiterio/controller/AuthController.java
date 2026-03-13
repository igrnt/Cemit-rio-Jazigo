package com.cemiterio.controller;

import com.cemiterio.dto.LoginDTO;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class AuthController {

    @PostMapping("/login")
    public boolean login(@RequestBody LoginDTO login) {

        if(login.getUsuario().equals("admin") && login.getSenha().equals("123")){
            return true;
        }

        return false;
    }
}