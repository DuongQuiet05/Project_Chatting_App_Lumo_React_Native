package com.duong.lumo.validate.impl;


import com.duong.lumo.exception.BadRequestException;
import com.duong.lumo.validate.ValidDisplayList;
import org.springframework.stereotype.Component;

@Component
public class ValidDisplayListImpl implements ValidDisplayList {
    @Override
    public void validPage(int page, int size, int totalElements) {
        if (page < 0) {
            throw new BadRequestException("Invalid page index! Must be >= 0.");
        }

        if (size <= 0) {
            throw new BadRequestException("Invalid page size! Must be > 0.");
        }

        int totalPages = (int) Math.ceil(totalElements / (double) size);

        if (totalPages == 0) {
            totalPages = 1;
        }

        if (page >= totalPages) {
            throw new BadRequestException("Invalid page index! Total pages: " + totalPages);
        }
    }


    @Override
    public void validSort(String sort) {
        if (sort == null || sort.isBlank()) {
            return; // hợp lệ, sẽ xử lý mặc định ASC ở chỗ khác
        }

        String normalized = sort.trim().toLowerCase();

        if (!normalized.equals("asc") && !normalized.equals("desc")) {
            throw new BadRequestException("Invalid sort direction! Must be 'asc' or 'desc'.");
        }
    }

}
