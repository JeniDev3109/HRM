package com.example.HRM.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "employee_bank_details")
public class EmployeeBankDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;
    private String empId;
    private String empName;
    private String location;
    private String designation;
    private String pfNo;
    private String uanNumber;
    private String bankAccount;
    private LocalDate doj;
    private Long yearlySalary;

}
