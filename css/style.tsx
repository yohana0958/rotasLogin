import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    padding: 20,
  },

  logo: {
    width: 450,
    height: 80,
    alignSelf: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },

  label: {
    fontWeight: 'bold',
    marginTop: 10,
    alignSelf: 'flex-start',
  },

  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginTop: 5,
    width: '100%',
  },

  link: {
    color: 'red',
    alignSelf: 'flex-end',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#3F51B5',
    color: '#fff',
    padding: 15,
    marginTop: 30,
    textAlign: 'center',
    width: '100%',
  }
});

export default styles;