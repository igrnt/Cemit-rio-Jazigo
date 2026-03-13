package com.cemiterio.controller;

import com.cemiterio.model.Jazigo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jazigos")
@CrossOrigin
public class JazigoController {

    @GetMapping
    public List<Jazigo> listar(){

        return List.of(
                new Jazigo(1L,"A","1",true,"5 Anos", "Peixoto"),
                new Jazigo(2L,"A","2",false,"3 Anos",  "Nobrega"),
                new Jazigo(3L,"B","1",true,"Sem Fim", "Souza"),
                new Jazigo(4L,"C","3",false,"2 Anos", "Owens"),
                new Jazigo(5L,"D","2",true,"5 Anos",  "Santos")
        );

    }
}