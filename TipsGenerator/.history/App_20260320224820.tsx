import { StatusBar } from 'expo-status-bar';
import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"


type tipsItem = {
  id: number
  containt: string
}

const motivationalTips: tipsItem[] = [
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

  const [tipsList, setTipsList] = useState<tipsItem[]>(motivationalTips);
  const [tipID,setTipID] = useState<tipsItem[id]>(motivationalTips);

  const addTipID = () => {
    if (motivationalTips.map() < 10) {
      setTipID(Math.max(0, tipID + 1))
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Gerador de Dicas
      </Text>

      <View style={styles.tipsContainer}>
        <Text style={styles.textTips}>
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Nova dica</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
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
  textTips: {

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
  }
})