package com.ejemplo.backend.Controller;

import com.ejemplo.backend.item;
import com.ejemplo.backend.Services.ItemService;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "*")
public class ItemController {
    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<item> getItems() throws IOException {
        return service.getAll();
    }

    @PostMapping
    public item addItem(@RequestBody item newItem) throws IOException {
        return service.save(newItem);
    }
}