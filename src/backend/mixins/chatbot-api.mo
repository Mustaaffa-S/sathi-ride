import Types "../types/chatbot";
import ChatbotLib "../lib/chatbot";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

mixin (
  botEntries : Map.Map<Text, Text>,
) {
  /// Query the Sathi Bot with a user text input
  public query func queryBot(input : Text) : async Types.BotQueryResponse {
    Runtime.trap("not implemented");
  };

  /// Admin: add or update a bot Q&A entry
  public func addBotEntry(keyword : Text, answer : Text) : async () {
    Runtime.trap("not implemented");
  };
};
