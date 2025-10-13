package com.example.HRM.DTO;

import lombok.*;
import java.time.LocalDate;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeBankDetailsDTO
{
    private String empName;
    private String location;
    private String designation;
    private String pfNo;
    private String uanNumber;
    private String bankAccount;
    private LocalDate doj;
    private Long yearlySalary;

}