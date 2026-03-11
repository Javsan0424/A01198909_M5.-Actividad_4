package com.ejemplo.backend.Services;

import com.ejemplo.backend.item;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value; 
import org.springframework.stereotype.Service; 
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service 
public class ItemService {

    @Value("${file.path:/app/data/item.json}")
    private String FILE_PATH;

    private final ObjectMapper mapper = new ObjectMapper();

    public List<item> getAll() throws IOException {
        File file = new File(FILE_PATH);
        if (!file.exists() || file.length() == 0) return new ArrayList<>();
        return mapper.readValue(file, new TypeReference<List<item>>() {});
    }

    public item save(item newItem) throws IOException {
        List<item> items = getAll();
        newItem.setId((long) (items.size() + 1));
        items.add(newItem);
        File file = new File(FILE_PATH);
        if (file.getParentFile() != null) file.getParentFile().mkdirs();
        mapper.writeValue(file, items);
        return newItem;
    }
}