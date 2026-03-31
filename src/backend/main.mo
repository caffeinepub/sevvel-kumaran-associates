import Time "mo:core/Time";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import List "mo:core/List";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type ConsultationBooking = {
    name : Text;
    email : Text;
    phone : Text;
    preferredDate : Text;
    serviceType : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let contactSubmissions = List.empty<ContactSubmission>();
  let consultationBookings = List.empty<ConsultationBooking>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactSubmissions.add(submission);
  };

  public shared ({ caller }) func bookConsultation(name : Text, email : Text, phone : Text, preferredDate : Text, serviceType : Text) : async () {
    let booking : ConsultationBooking = {
      name;
      email;
      phone;
      preferredDate;
      serviceType;
      timestamp = Time.now();
    };
    consultationBookings.add(booking);
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray().sort();
  };

  public query ({ caller }) func getConsultationBookings() : async [ConsultationBooking] {
    consultationBookings.toArray();
  };
};
