package com.duong.lumo.validate;

import org.springframework.web.multipart.MultipartFile;

public interface ValidImage {
    String validAndUploadImage(MultipartFile file, long maxSize, String allowedTypes);
}
