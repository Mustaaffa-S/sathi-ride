import Types "../types/chatbot";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

module {
  /// Seed the default Q&A entries into the map
  public func seedDefaults(entries : Map.Map<Text, Text>) {
    Runtime.trap("not implemented");
  };

  /// Return best matching bot answer for user input text
  public func findAnswer(entries : Map.Map<Text, Text>, input : Text) : Types.BotQueryResponse {
    Runtime.trap("not implemented");
  };
};
