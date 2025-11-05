package com.duong.lumo.dto.response.account;


import com.duong.lumo.model.enums.AccountStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AccountResponse {
    private Integer id;
    private String fullName;
    private String displayName;
    private String email;
    private String phone;
    private String bio;
    private AccountStatus status;
    private List<String> roles;
}