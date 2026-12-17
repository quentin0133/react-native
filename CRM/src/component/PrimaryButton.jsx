import { StyleSheet, Text, TouchableOpacity } from "react-native";

const PrimaryButton = ({ style, children, ...props }) => {
  return (
    <TouchableOpacity style={[styles.primaryBtn, style]} {...props}>
      <Text style={styles.primaryBtnText}>{children}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  primaryBtn: {
    backgroundColor: "#2563EB",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 6,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
