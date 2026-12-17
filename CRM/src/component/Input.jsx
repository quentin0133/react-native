import { TextInput, StyleSheet } from "react-native";

const Input = ({ style, ...props }) => {
  return <TextInput style={[styles.input, style]} {...props} />;
};

export default Input;

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: "#0F172A",
  },
});
