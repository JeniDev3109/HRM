package com.example.HRM.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "salary")
public class Salary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String empId;
    private String empName;
    private String designation;
    private String location;
    private LocalDate doj;
    private String uanNumber;
    private String pfNo;
    private String salaryMonth;
    private Integer daysInMonth;
    private Integer daysPayable;
    private Integer lop;

    // Earnings
    private Double basic;
    private Double hra;
    private Double conveyance;
    private Double cca;
    private Double specialAllowance;
    private Double medicalAllowance;
    private Double carFuelReimbursement;
    private Double statutoryBonus;
    private Double incentive;
    private Double leaveEncashment;
    private Double otherIncome;
    private double basicActual;
    private double hraActual;
    private double ccaActual;
    private double conveyanceActual;
    private double medicalAllowanceActual;
    private double specialAllowanceActual;

    // Deductions
    private Double pf;
    private Double vpf;
    private Double esi;
    private Double professionalTax;
    private Double kcc;
    private Double incomeTax;
    private Double loanDeduction;
    private Double cabDeduction;
    private Double foodDeduction;
    private Double insurance;
    private Double labourWelfareFund;
    private Double otherDeduction;

    // Totals
    private Double grossSalary;
    private Double totalDeductions;
    private Double netPayable;

    // Annual salary input
    private Double yearSalary;

    // Bank
    private String bankAccount;

}
