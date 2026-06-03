/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Facility {
  id: string;
  nameName: string; // Gujarati
  engName: string; // English
  icon: string; // Lucide icon identifier
  description: string;
}

export interface RoomType {
  id: string;
  name: string;
  price: string;
  capacity: string;
  description: string;
  features: string[];
  image: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: "exterior" | "deity" | "devotees" | "rituals";
  url: string;
  caption: string;
}

export interface Booking {
  roomTypeId: string;
  roomName: string;
  fullName: string;
  phone: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: number;
}

export interface Inquiry {
  fullName: string;
  phone: string;
  email: string;
  messageType: "booking" | "darshan" | "donation" | "other";
  message: string;
}
