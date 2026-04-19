import UserTypes "types/user";
import RideTypes "types/ride";
import ChatTypes "types/chat";
import List "mo:core/List";
import Map "mo:core/Map";

import UserApi "mixins/user-api";
import RideApi "mixins/ride-api";
import ChatApi "mixins/chat-api";
import ChatbotApi "mixins/chatbot-api";

actor {
  // ── User domain state ──────────────────────────────────────────────
  let users       : List.List<UserTypes.UserInternal> = List.empty();
  let nextUserId  : [var Nat] = [var 0];
  let sessions    : Map.Map<Text, Nat>                = Map.empty(); // token → userId

  // ── Ride domain state ──────────────────────────────────────────────
  let rides       : List.List<RideTypes.RideSearch> = List.empty();
  let matches     : List.List<RideTypes.Match>      = List.empty();
  let nextRideId  : [var Nat] = [var 0];
  let nextMatchId : [var Nat] = [var 0];

  // ── Chat domain state ──────────────────────────────────────────────
  let messages    : List.List<ChatTypes.Message> = List.empty();
  let nextMsgId   : [var Nat] = [var 0];

  // ── Chatbot state ──────────────────────────────────────────────────
  let botEntries  : Map.Map<Text, Text> = Map.empty();

  // ── Mixin composition ─────────────────────────────────────────────
  include UserApi(users, nextUserId, sessions);
  include RideApi(users, rides, matches, sessions, nextRideId, nextMatchId);
  include ChatApi(messages, sessions, nextMsgId);
  include ChatbotApi(botEntries);
};
