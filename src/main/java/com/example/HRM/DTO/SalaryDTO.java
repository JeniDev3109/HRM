package com.example.HRM.DTO;

import lombok.Data;
import java.time.LocalDate;

@Data
public class SalaryDTO {
    private String empId;
    private String empName;
    private String designation;
    private String location;
    private LocalDate doj; // Date of Joining
    private String uanNumber;
    private String pfNo;
    private String salaryMonth;
    private Integer daysInMonth;
    private Integer daysPayable;
    private Integer lop;

    // Salary Components
    private Double basic;
    private Double hra;
    private Double conveyance;
    private Double cca; // City Compensatory Allowance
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

    // Bank + Salary Month
    private String bankAccount;

}
