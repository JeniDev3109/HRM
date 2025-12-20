package com.example.HRM.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "EmployeePersonal")
@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PersonalDetails {

    @Id
    private String empId;
    private String firstName;
    private String lastName;
    private String dob;
    private String officialMailId;
    private String designation;
    private String role;
    private String mobileNumber;
    private String location;
    private String presentAddress;
    private String permanentAddress;
    private String reportingManager;
    private String gender;
    private String salutation;
    private int age;
    private String username;
    private String bloodGroup;
    private String maritalStatus;
//    private String emergencyContactPerson;
    private String emergencyContactNumber;
    private String fatherName;
    private String motherName;
    private String uanNumber;
    private String aadharNumber;
    private String panNumber;
    private String personalMailId;

    public void setUser(User user) {
    }
}
