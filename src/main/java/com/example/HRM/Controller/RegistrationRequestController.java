package com.example.HRM.Controller;

import com.example.HRM.DTO.FullRegisterRequest;
import com.example.HRM.Entity.RegistrationRequest;
import com.example.HRM.ServiceImpl.RegistrationRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/inbox")
@RequiredArgsConstructor
public class RegistrationRequestController {

    private final RegistrationRequestService requestService;

    // Submit new registration → goes to Inbox
    @PostMapping("/submit")
    public ResponseEntity<?> submitRequest(@ModelAttribute FullRegisterRequest req) throws IOException {
        RegistrationRequest saved = requestService.createRequest(req);
        return ResponseEntity.ok(saved);
    }

    // Admin fetches all pending requests
    @GetMapping("/pending")
    public ResponseEntity<List<RegistrationRequest>> getPendingRequests() {
        return ResponseEntity.ok(requestService.getPendingRequests());
    }

    // Admin approves request
    @PostMapping("/{id}/approve")
    public ResponseEntity<String> approve(@PathVariable Long id) throws IOException {
        return ResponseEntity.ok(requestService.approveRequest(id));
    }

    // Admin rejects request
    @PostMapping("/{id}/reject")
    public ResponseEntity<String> reject(@PathVariable Long id) {
        return ResponseEntity.ok(requestService.rejectRequest(id));
    }
}
