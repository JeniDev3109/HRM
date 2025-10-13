//package com.example.HRM.Entity;
//
//import jakarta.persistence.*;
//import lombok.AllArgsConstructor;
//import lombok.Getter;
//import lombok.NoArgsConstructor;
//import lombok.Setter;
//
//import java.time.LocalDate;
//
//@Entity
//@Table(name = "settlement_salary")
//@Getter
//@Setter
//@NoArgsConstructor
//@AllArgsConstructor
//public class SettlementSalary {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    // Employee details
//    private String empId;
//    private String empName;
//    private String designation;
//    private String location;
//    private LocalDate doj; // Date of Joining
//    private String uanNumber;
//    private String pfNo;
//    private String bankAccount;
//
//    // Salary period
//    private String month;  // e.g., "10", "Oct", "October"
//    private int year;
//    private int totalDaysPayable;
//    private int fullMonthDaysUsed;
//    private int extraDays;
//    private int daysInMonth;
//
//
//    // Earnings
//    private Double basic;
//    private Double hra;
//    private Double conveyance;
//    private Double cca;
//    private Double specialAllowance;
//    private Double medicalAllowance;
//    private Double carFuelReimbursement;
//    private Double statutoryBonus;
//    private Double incentive;
//    private Double leaveEncashment;
//    private Double otherIncome;
//
//    private double basicActual;
//    private double hraActual;
//    private double ccaActual;
//    private double conveyanceActual;
//    private double medicalAllowanceActual;
//    private double specialAllowanceActual;
//
//    // Deductions
//    private Double pf;
//    private Double vpf;
//    private Double esi;
//    private Double professionalTax;
//    private Double kcc;
//    private Double incomeTax;
//    private Double loanDeduction;
//    private Double cabDeduction;
//    private Double foodDeduction;
//    private Double insurance;
//    private Double labourWelfareFund;
//    private Double otherDeduction;
//
//    // Totals
//    private Double totalDeductions;
//    private double yearlySalary;
//    private double monthlySalary;
//    private double perDaySalary;
//    private double fullMonthAmount;
//    private double extraDaysAmount;
//
//
//    // Settlement total
//    private double totalSettlementAmount; // fullMonthAmount + extraDaysAmount
//}
