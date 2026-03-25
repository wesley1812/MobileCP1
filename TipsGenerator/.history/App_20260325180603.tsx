import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { LinearGradient } from 'expo-linear-gradient';
import Octicons from "@react-native-vector-icons/octicons";


type tips = {
  id: number
  containt: string
}


const motivationalTips: tips[] = [
  { id: 1, containt: "O sucesso é a soma de pequenos esforços repetidos dia após dia." },
  { id: 2, containt: "Acredite que você pode e você já está no meio do caminho." },
  { id: 3, containt: "Não espere por oportunidades, crie-as." },
  { id: 4, containt: "Sua única limitação é aquela que você impõe em sua própria mente." },
  { id: 5, containt: "Grandes coisas nunca vêm de zonas de conforto." },
  { id: 6, containt: "O que você faz hoje pode melhorar todos os seus amanhãs." },
  { id: 7, containt: "Falhar é a oportunidade de começar de novo com mais inteligência." },
  { id: 8, containt: "Não pare até se orgulhar de si mesmo." },
  { id: 9, containt: "A persistência é o caminho do êxito." },
  { id: 10, containt: "Foque no progresso, não na perfeição." }
];

export default function App() {

  const [tipID,setTipID] = useState<number>(0);

  const addTipID = () => {
    if (tipID + 1 < motivationalTips.length) {
      setTipID(tipID + 1)
    } else {
      setTipID(1)
    }
  }

  return (
    <LinearGradient
    colors={['#F0F8FF', '#E6F3FF']}
    style={styles.container}>
      <Text style={styles.title}>
        Gerador de Dicas
      </Text>

      <View style={styles.tipsContainer}>
        <View style={styles.iconContainer}>
          <Octicons name ="light-bulb" size={80} color="orange" backgroundColor="yellow" />
        </View>
        <Text>
          {motivationalTips[tipID].containt}
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={addTipID}>
            <Text style={styles.buttonText}>Nova dica</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 40,
    textAlign: 'center',
  },
  tipsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 40,
    paddingVertical: 100,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    elevation: 1
  },
  footer: {
    width: "100%",
    paddingHorizontal: 30,
    marginBottom: 10
  },
  button: {
    marginBottom: 20,
    backgroundColor: '#0284c7',
    paddingVertical: 22,
    borderRadius: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText:{
    color: "#FFF",
    fontSize: 15
  },
  iconContainer:{
    position: 'absolute',
    top: -90,
    backgroundColor: "#ffffe0",
    borderRadius: 100,
    borderWidth: 50,
    borderColor: "",
    borderColor: "#",
    marginLeft: 60,
    opacity: 0.5
  
  }
})