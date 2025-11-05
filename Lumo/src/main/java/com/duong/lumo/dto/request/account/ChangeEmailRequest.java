package com.duong.lumo.dto.request.account;

import com.duong.lumo.validate.ValidEmail;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChangeEmailRequest {
    @NotBlank(message = "Email must not be blank")
    @ValidEmail
    private String newEmail;
}
