import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SELECOES = [
  { id: 'brasil',    nome: 'Brasiiiiil',    bandeira: '🇧🇷' },
  { id: 'argentina', nome: 'Argentina', bandeira: '🇦🇷' },
  { id: 'franca',    nome: 'França',    bandeira: '🇫🇷' },
  { id: 'alemanha',  nome: 'Alemanha',  bandeira: '🇩🇪' },
  { id: 'espanha',   nome: 'Espanha',   bandeira: '🇪🇸' },
  { id: 'inglaterra',nome: 'Inglaterra',bandeira: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'portugal',  nome: 'Portugal',  bandeira: '🇵🇹' },
  { id: 'uruguai',   nome: 'Uruguai',   bandeira: '🇺🇾' },
];

export default function HomeScreen() {
  const [nome, setNome] = useState('');
  const [escolhida, setEscolhida] = useState<string | null>(null);
  const [resultado, setResultado] = useState('');

  function handleEnviar() {
    if (!nome.trim()) { Alert.alert('Atenção', 'Digite seu nome!'); return; }
    if (!escolhida)   { Alert.alert('Atenção', 'Escolha uma seleção!'); return; }
    const s = SELECOES.find((s) => s.id === escolhida)!;
    setResultado(`${nome.trim()} escolheu ${s.bandeira} ${s.nome} para ganhar a Copa do Mundo!`);
  }

  return (
    <View style={styles.bg}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.trofeu}>🏆</Text>
            <Text style={styles.titulo}>Copa do Mundo</Text>
            <Text style={styles.subtitulo}>Quem vai ser campeão?</Text>
          </View>

          {/* Card principal */}
          <View style={styles.card}>

            <Text style={styles.label}>Seu nome</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome..."
              placeholderTextColor="#9E9E9E"
              value={nome}
              onChangeText={setNome}
            />

            <Text style={[styles.label, { marginTop: 20 }]}>Escolha a campeã</Text>

            <View style={styles.grid}>
              {SELECOES.map((s) => {
                const selecionada = escolhida === s.id;
                return (
                  <TouchableOpacity
                    key={s.id}
                    style={[styles.selecaoCard, selecionada && styles.selecaoCardAtiva]}
                    onPress={() => setEscolhida(s.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.bandeira}>{s.bandeira}</Text>
                    <Text style={[styles.nomeSelecao, selecionada && styles.nomeSelecaoAtivo]}>
                      {s.nome}
                    </Text>
                    {selecionada && <Text style={styles.check}>✓</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.botao} onPress={handleEnviar} activeOpacity={0.85}>
              <Text style={styles.botaoTexto}>🚀 Enviar</Text>
            </TouchableOpacity>
          </View>

          {/* Resultado */}
          {resultado !== '' && (
            <View style={styles.resultadoCard}>
              <Text style={styles.resultadoEmoji}>🎉</Text>
              <Text style={styles.resultadoTexto}>{resultado}</Text>
            </View>
          )}

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#0D1B2A',
  },
  scroll: {
    padding: 20,
    gap: 20,
    paddingBottom: 40,
  },

  /* Header */
  header: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  trofeu: {
    fontSize: 64,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFD700',
    letterSpacing: 1,
    marginTop: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#90A4AE',
    marginTop: 4,
  },

  /* Card principal */
  card: {
    backgroundColor: '#1A2A3A',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  label: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0D1B2A',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#2E4057',
  },

  /* Grid de seleções */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  selecaoCard: {
    width: '47%',
    backgroundColor: '#0D1B2A',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#2E4057',
    position: 'relative',
  },
  selecaoCardAtiva: {
    borderColor: '#FFD700',
    backgroundColor: '#1E2D1A',
  },
  bandeira: {
    fontSize: 36,
    marginBottom: 6,
  },
  nomeSelecao: {
    fontSize: 13,
    fontWeight: '600',
    color: '#90A4AE',
  },
  nomeSelecaoAtivo: {
    color: '#FFD700',
  },
  check: {
    position: 'absolute',
    top: 8,
    right: 10,
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '800',
  },

  /* Botão */
  botao: {
    backgroundColor: '#FFD700',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoTexto: {
    color: '#0D1B2A',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  /* Resultado */
  resultadoCard: {
    backgroundColor: '#1A2A3A',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFD700',
    gap: 10,
  },
  resultadoEmoji: {
    fontSize: 40,
  },
  resultadoTexto: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 26,
  },
});
