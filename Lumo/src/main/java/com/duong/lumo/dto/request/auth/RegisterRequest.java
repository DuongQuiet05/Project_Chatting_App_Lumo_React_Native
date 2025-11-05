package com.duong.lumo.dto.request.auth;


import com.duong.lumo.validate.ValidEmail;
import com.duong.lumo.validate.ValidPassword;
import com.duong.lumo.validate.ValidPhone;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class RegisterRequest {
    @NotBlank(message = "Full name must not be blank")
    private String fullName;

    @NotBlank(message = "Display name must not be blank")
    private String displayName;

    @ValidEmail(message = "Invalid email format")
    @NotBlank(message = "Email must not be blank")
    private String email;

    @NotBlank(message = "Password must not be blank")
    @ValidPassword(message = "Password must be at least 8 characters long and include at least 1 letter and 1 number")
    private String password;


    @NotBlank(message = "Password confirmation must not be blank")
    private String confirmPassword;

    @NotBlank(message = "Phone number must not be blank")
    @ValidPhone(message = "Invalid Vietnamese phone number format")
    private String phone;
}

