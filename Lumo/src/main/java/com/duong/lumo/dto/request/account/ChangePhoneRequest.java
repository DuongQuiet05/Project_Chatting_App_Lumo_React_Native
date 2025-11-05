package com.duong.lumo.dto.request.account;

import com.duong.lumo.validate.ValidPhone;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChangePhoneRequest {

    @NotBlank(message = "Phone must not be blank")
    @ValidPhone
    private String newPhone;
}
