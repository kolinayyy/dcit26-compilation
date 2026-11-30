import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
      <View style={styles.profileContainer}>
        <Text style={styles.title}>Student Profile</Text>

        <View style={styles.section}>
          <Text style={styles.heading}>Name:</Text>
          <Text style={styles.content}>Sophia Coleen Legaspi</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Age:</Text>
          <Text style={styles.content}>20</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Course/Year/Section:</Text>
          <Text style={styles.content}>BSCS 3-2</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>About me:</Text>
          <Text style={styles.content}>
            I am a computer science student from Cavite State University - Main
            Campus interested in data engineering and analytics, cloud, AI, and
            networking, and a social media marketing intern from Tutorials Dojo
            who is passionate in sharing new tech trends and information in
            creative forms.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Achievements:</Text>
          <Text style={styles.content}>
            • AWSUG BuildHers+ PH Student AmbassadHER
          </Text>
          <Text style={styles.content}>• Hackathon Finalist</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Skills:</Text>
          <Text style={styles.content}>• Programming</Text>
          <Text style={styles.content}>• AI proficiency</Text>
          <Text style={styles.content}>• Content Writing</Text>
          <Text style={styles.content}>• UIUX Designing</Text>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({

  profileContainer: {
    padding: 25,
    margin: 20,
    marginTop: 50,
    backgroundColor: 'white',
    borderRadius: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1E3A8A',
    marginBottom: 25,
  },

  section: {
    marginBottom: 18,
  },

  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 5,
    textAlign: 'left',
  },

  content: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 23,
    textAlign: 'left',
  },
});