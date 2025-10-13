package com.example.HRM.DTO;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
  public class LoginResponse
  {
      private String accessToken;
      private String refreshToken;
      private String name;
      private String empId;
      private String role;
    }
