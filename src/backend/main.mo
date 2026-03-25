import Time "mo:core/Time";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";

actor {
  type ContactFormSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactFormSubmission {
    public func compare(submission1 : ContactFormSubmission, submission2 : ContactFormSubmission) : Order.Order {
      Int.compare(submission1.timestamp, submission2.timestamp);
    };
  };

  type Testimonial = {
    clientName : Text;
    feedback : Text;
  };

  type WebsiteInfo = {
    services : [Text];
    testimonials : [Testimonial];
  };

  let submissions = Map.empty<Text, ContactFormSubmission>();

  var websiteInfo : WebsiteInfo = {
    services = [];
    testimonials = [];
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async Text {
    let id = name # Time.now().toText();
    let newSubmission : ContactFormSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    submissions.add(id, newSubmission);
    id;
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactFormSubmission] {
    submissions.values().toArray().sort().reverse();
  };

  public shared ({ caller }) func updateWebsiteInfo(services : [Text], testimonials : [Testimonial]) : async () {
    websiteInfo := {
      services;
      testimonials;
    };
  };

  public query ({ caller }) func getWebsiteInfo() : async WebsiteInfo {
    websiteInfo;
  };

  public shared ({ caller }) func deleteSubmission(id : Text) : async () {
    if (not submissions.containsKey(id)) { Runtime.trap("Submission does not exist") };
    submissions.remove(id);
  };
};
