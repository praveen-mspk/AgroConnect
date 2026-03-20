package com.agro.rent.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "machine_videos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MachineVideo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String videoUrl;

    @ManyToOne
    @JoinColumn(name = "machine_id")
    private Machine machine;
}