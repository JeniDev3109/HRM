package com.example.HRM.DTO;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeBasicDTO
{
    private String empId;
    private String empName; // firstName + lastName combined
}
