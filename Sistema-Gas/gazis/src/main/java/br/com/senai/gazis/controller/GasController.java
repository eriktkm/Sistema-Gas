package br.com.senai.gazis.controller;

import br.com.senai.gazis.dto.LoginDTO;
import br.com.senai.gazis.model.Gas;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
public class GasController {

    @PostMapping("/login")
    public boolean login(@RequestBody LoginDTO login) {

        if ("admin".equals(login.getUsuario()) && "123".equals(login.getSenha())) {
            return true;
        }

        return false;
    }

    @GetMapping("/gas")
    public List<Gas> listarGas() {

        List<Gas> lista = new ArrayList<>();

        lista.add(new Gas(1L, 6, "GLP", 60.0));
        lista.add(new Gas(2L, 13, "GLP", 120.0));
        lista.add(new Gas(3L, 13, "GLP Industrial", 380.0));

        return lista;
    }
}