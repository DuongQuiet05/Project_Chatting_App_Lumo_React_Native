package com.duong.lumo.validate.impl;


import com.duong.lumo.validate.ValidEmail;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class ValidEmailImpl implements ConstraintValidator<ValidEmail, String> {
    private static final String GMAIL_REGEX = "^[A-Za-z][A-Za-z0-9]{4,}@gmail\\.com$";

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.trim().isEmpty()) {
            return true;
        }
        return value.matches(GMAIL_REGEX);
    }
}
