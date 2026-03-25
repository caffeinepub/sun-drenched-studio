import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactFormSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface WebsiteInfo {
    testimonials: Array<Testimonial>;
    services: Array<string>;
}
export type Time = bigint;
export interface Testimonial {
    clientName: string;
    feedback: string;
}
export interface backendInterface {
    deleteSubmission(id: string): Promise<void>;
    getAllSubmissions(): Promise<Array<ContactFormSubmission>>;
    getWebsiteInfo(): Promise<WebsiteInfo>;
    submitContactForm(name: string, email: string, phone: string, message: string): Promise<string>;
    updateWebsiteInfo(services: Array<string>, testimonials: Array<Testimonial>): Promise<void>;
}
