import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { FlightBooking } from './flight-booking.entity';

@Entity('flight_segments')
export class FlightSegment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  bookingId: string;

  @Column({ length: 10 })
  flightNumber: string;

  @Column({ length: 3 })
  airline: string;

  @Column({ length: 3 })
  departureAirport: string;

  @Column({ length: 3 })
  arrivalAirport: string;

  @Column({ type: 'timestamp' })
  departureTime: Date;

  @Column({ type: 'timestamp' })
  arrivalTime: Date;

  @Column({ nullable: true })
  cabin: string;

  @Column({ type: 'int', default: 0 })
  segmentOrder: number;

  @ManyToOne(() => FlightBooking, (booking) => booking.segments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'bookingId' })
  booking: FlightBooking;
}
