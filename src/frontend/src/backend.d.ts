import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LoginRequest {
    email: string;
    passwordHash: string;
}
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: RideSearchResponse;
} | {
    __kind__: "err";
    err: string;
};
export interface User {
    id: UserId;
    createdAt: Timestamp;
    isActive: boolean;
    email: string;
    avatarUrl: string;
    gender: Gender;
    firstName: string;
}
export interface RideSearchRequest {
    destination: string;
    userId: UserId;
    startLoc: string;
}
export interface StrangerProfile {
    id: UserId;
    tag: string;
    name: string;
    avatarUrl: string;
    gender: Gender;
}
export type RideId = bigint;
export type Result_5 = {
    __kind__: "ok";
    ok: Match;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: Message;
} | {
    __kind__: "err";
    err: string;
};
export type MatchId = bigint;
export interface Match {
    id: MatchId;
    createdAt: Timestamp;
    rideId: RideId;
    userId1: UserId;
    userId2: UserId;
}
export type Result_4 = {
    __kind__: "ok";
    ok: boolean;
} | {
    __kind__: "err";
    err: string;
};
export type UserId = bigint;
export interface SendMessageRequest {
    text: string;
    receiverId: UserId;
    senderId: UserId;
}
export interface UpdateProfileRequest {
    email?: string;
    avatarUrl?: string;
    gender?: Gender;
    firstName?: string;
}
export interface RideSearch {
    id: RideId;
    destination: string;
    userId: UserId;
    startLoc: string;
    createdAt: Timestamp;
    distanceKm: number;
    estimatedCost: number;
}
export type Result_3 = {
    __kind__: "ok";
    ok: LoginResponse;
} | {
    __kind__: "err";
    err: string;
};
export type Result = {
    __kind__: "ok";
    ok: User;
} | {
    __kind__: "err";
    err: string;
};
export type SessionToken = string;
export interface RideSearchResponse {
    ride: RideSearch;
    strangers: Array<StrangerProfile>;
}
export interface RegisterRequest {
    email: string;
    avatarUrl: string;
    gender: Gender;
    passwordHash: string;
    firstName: string;
}
export type MessageId = bigint;
export interface Message {
    id: MessageId;
    createdAt: Timestamp;
    text: string;
    receiverId: UserId;
    senderId: UserId;
}
export interface LoginResponse {
    token: string;
    user: User;
}
export interface BotQueryResponse {
    answer: string;
}
export enum Gender {
    other = "other",
    female = "female",
    male = "male"
}
export interface backendInterface {
    addBotEntry(keyword: string, answer: string): Promise<void>;
    connectStranger(token: SessionToken, strangerId: UserId, rideId: RideId): Promise<Result_5>;
    deactivateAccount(token: SessionToken): Promise<Result_4>;
    deleteAccount(token: SessionToken, passwordHash: string): Promise<Result_4>;
    getConversation(token: SessionToken, otherUserId: UserId): Promise<Array<Message>>;
    getRide(id: RideId): Promise<RideSearch | null>;
    getUserByEmail(email: string): Promise<User | null>;
    getUserById(id: UserId): Promise<User | null>;
    listMatches(token: SessionToken): Promise<Array<Match>>;
    login(req: LoginRequest): Promise<Result_3>;
    logout(token: SessionToken): Promise<void>;
    queryBot(input: string): Promise<BotQueryResponse>;
    register(req: RegisterRequest): Promise<Result>;
    searchRide(token: SessionToken, req: RideSearchRequest): Promise<Result_2>;
    sendMessage(token: SessionToken, req: SendMessageRequest): Promise<Result_1>;
    updateProfile(token: SessionToken, req: UpdateProfileRequest): Promise<Result>;
}
