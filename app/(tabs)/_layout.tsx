  import React, { useEffect, useState } from 'react';
  // Gerenciamento de armazenamento persistente (usado para dados de login)
  import AsyncStorage from '@react-native-async-storage/async-storage';
  // Importações de Navegação
  import { createDrawerNavigator } from '@react-navigation/drawer';
  import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
  import { createStackNavigator } from '@react-navigation/stack'; // Não está sendo usado, mas importado
  import { Ionicons } from '@expo/vector-icons';
  import { Pressable } from 'react-native';
  // Componentes e Hooks do Expo/Projeto
  import { useColorScheme } from '@/hooks/useColorScheme';
  import { Colors } from '@/constants/Colors';
  // Telas (Rotas)
  import LoginScreen from '../(tabs)/usuario/Login';
  import RegistroUser from '../(tabs)/usuario/RegistroUser';
  import GerenciamentoServico from '../(tabs)/servico/GerenciamentoServico';
  import HomeScreen from './index';
  import AboutScreen from './Index/AboutScreen';
  import ServiceScreen from './Index/ServiceScreen';
  import PortfolioScreen from './Index/PortfolioScreen';
  import TestimonialScreen from './Index/TestimonialScreen';
  import BlogScreen from './Index/BlogScreen';
  import ContactScreen from './Index/ContactScreen';
  import { RouteProp } from '@react-navigation/native';
  import { LinearGradient } from 'expo-linear-gradient';
  import CadastroAtendimento from './agendamento/CadastroAtendimento';
  import GerenciamentoUser from '../(tabs)/usuario/GerenciamentoUser';
  import GerenciamentoAgendamentoUser from '../(tabs)/agendamento/GerenciamentoAgendamentoUser';
  import GerenciamentoAgendamento from '../(tabs)/agendamento/GerenciamentoAgendamento';
  import Relatorio from '../(tabs)/agendamento/Relatorio';
  import AlterarSenhaScreen from '../(tabs)/usuario/AlterarSenha';
  import RedefinirSenhaScreen from '../(tabs)/usuario/RedefinirSenha';
  import { View, Text, Image, StyleSheet } from 'react-native';
  // Componente de conteúdo personalizado do Drawer
  import CustomDrawerContent from './CustomDrawerContent';

  // Tipagem básica
  type ColorScheme = 'light' | 'dark';

  // Inicialização dos Navegadores
  const DrawerNavigator = createDrawerNavigator();
  const TabNavigator = createBottomTabNavigator();
  const Stack = createStackNavigator(); // Não usado
  type IconName =
      | 'home'
      | 'information'
      | 'construct'
      | 'briefcase'
      | 'people'
      | 'file-tray'
      | 'call';

  /**
   * Componente de Navegação por Abas (Bottom Tab Navigator).
   * Contém as telas principais do site/app.
   */
  function Tabs() {
      const colorScheme = useColorScheme();

      return (
          <TabNavigator.Navigator
              initialRouteName="Home"
              screenOptions={({ route }: { route: RouteProp<any, any> }) => ({
                  // Lógica para definir o ícone com base no nome da rota
                  tabBarIcon: ({ color, size }: { color: string; size: number }) => {
                      let iconName: IconName;

                      switch (route.name) {
                          case 'Home':
                              iconName = 'home';
                              break;
                          case 'Sobre nos':
                              iconName = 'information';
                              break;
                          case 'Nossos serviços':
                              iconName = 'construct';
                              break;
                          case 'Portfolio':
                              iconName = 'briefcase';
                              break;
                          case 'Depoimentos':
                              iconName = 'people';
                              break;
                          case 'Noticias sobre nossos serviços':
                              iconName = 'file-tray';
                              break;
                          case 'Contate -me':
                              iconName = 'call';
                              break;
                          default:
                              iconName = 'home';
                      }

                      return <Ionicons name={iconName} size={size} color={color} />;
                  },
                  // Estilos do Header (cabeçalho da tela)
                  headerTintColor: '#ffffffff',
                  headerTitleStyle: {
                      fontSize: 20,
                      fontWeight: 'bold',
                      textAlign: 'center',
                  },
                  // Background do Header com LinearGradient
                  headerBackground: () => (
                      <LinearGradient
                          colors={['#e80642ff', '#e19016ff']} 	 /* cor de fundo */
                          style={styles.headerGradient}
                          start={[0, 0]}
                          end={[1, 0]}
                      />
                  ),
                  // Rótulo da Aba (abaixo do ícone)
                  tabBarLabel: ({ focused, color }) => (
                      <Text style={{ color, textAlign: 'center', fontSize: 12 }}>
                          {route.name}
                      </Text>
                  ),
                  // Estilos da Barra de Abas (roda-pé)
                  tabBarStyle: {
                      backgroundColor: '#e82b0eff', // Cor de fundo da barra de abas
                      borderTopLeftRadius: 20, // Bordas arredondadas
                      borderTopRightRadius: 20,
                      position: 'absolute', // Garante que fique na parte inferior
                      bottom: 0,
                      left: 0,
                      right: 0,
                      elevation: 10, // Sombra (Android)
                      shadowColor: '#000', // Cor da sombra (iOS)
                      shadowOffset: { width: 0, height: -2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 10,
                      paddingBottom: 10,
                  },
              })}
          >
              {/* Definição das Telas de Abas */}
              <TabNavigator.Screen name="Home" component={HomeScreen} options={{ title: 'Página Inicial' }} />
              <TabNavigator.Screen name="Sobre nos" component={AboutScreen} options={{ title: 'Sobre Nós' }} />
              <TabNavigator.Screen name="Nossos serviços" component={ServiceScreen} options={{ title: 'Nossos Serviços' }} />
              <TabNavigator.Screen name="Portfolio" component={PortfolioScreen} options={{ title: 'Portfólio' }} />
              <TabNavigator.Screen name="Depoimentos" component={TestimonialScreen} options={{ title: 'Depoimentos' }} />
              <TabNavigator.Screen name="Noticias sobre nossos serviços" component={BlogScreen} options={{ title: 'Notícias' }} />
              <TabNavigator.Screen name="Contate -me" component={ContactScreen} options={{ title: 'Contato' }} />
          </TabNavigator.Navigator>
      );
  }

  /**
   * Componente principal de Layout.
   * Configura o Navegador de Gaveta (Drawer Navigator) e a lógica de autenticação.
   */
  export default function DrawerLayout() {
      const colorScheme = useColorScheme() as ColorScheme;
      
      // Estados para armazenar informações do usuário do AsyncStorage
      const [userType, setUserType] = useState<string | null>(null);
      const [userEmail, setUserEmail] = useState<string | null>(null); // Não usado diretamente, mas mantido
      const [userPhoto, setUserPhoto] = useState<string | null>(null); // Não usado diretamente, mas mantido
      const [userId, setUserId] = useState<string | null>(null); // Não usado diretamente, mas mantido
      const [nome, setNome] = useState<string | null>(null); // Não usado diretamente, mas mantido
      const [user, setUser] = useState<{ email: string; userType: string; photo?: string } | null>(null); // Objeto do usuário (não essencial, mas mantido)
      const [loading, setLoading] = useState(true);
      const [isLoggedIn, setIsLoggedIn] = useState(false); // Não usado

      /**
       * Função assíncrona para carregar os dados do usuário no AsyncStorage.
       */
      const fetchUserData = async () => {
          try {
              const email = await AsyncStorage.getItem('userEmail');
              const userTypeStored = await AsyncStorage.getItem('userType');
              const photo = await AsyncStorage.getItem('userPhoto');
              const id = await AsyncStorage.getItem('userId');
              const nomeCompleto = await AsyncStorage.getItem('nome');

              if (email && userTypeStored) {
                  setUser({ email, userType: userTypeStored, photo: photo || undefined });
              }

              if (userTypeStored) {
                  setUserType(userTypeStored);
              }

              if (id) {
                  setUserId(id);
              }

              if (nomeCompleto) {
                  setNome(nomeCompleto);
              }
          } catch (error) {
              console.error('Erro ao carregar dados do usuário:', error);
          } finally {
              setLoading(false);
          }
      };

      // Efeito para carregar os dados do usuário apenas na montagem
      useEffect(() => {
          fetchUserData();
      }, []);


      // Exibe nada (tela de splash/carregamento) enquanto os dados são carregados
      if (loading) {
          return null;
      }

      /**
       * Função para limpar todos os dados do AsyncStorage e resetar os estados de usuário (Logout).
       */
      const handleLogout = async () => {
          try {
              await AsyncStorage.clear();
              // Resetar todos os estados para forçar a re-renderização e mostrar as telas de Login/Registro
              setUserType(null); 
              setUserEmail(null);
              setUserPhoto(null);
              setUserId(null);
              setNome(null);
              setUser(null);
          } catch (error) {
              console.error('Erro ao remover dados do usuário:', error);
          }
      };

      /**
       * Função para recarregar os dados do usuário, usada ao abrir o Drawer.
       * Isto garante que o Drawer mostre o estado de login mais recente.
       */
      const loadUserData = async () => {
          try {
              const [
                  userTypeStored,
                  emailStored,
                  photoStored,
                  userIdStored,
                  nomeStored,
              ] = await Promise.all([
                  AsyncStorage.getItem('userType'),
                  AsyncStorage.getItem('userEmail'),
                  AsyncStorage.getItem('userPhoto'),
                  AsyncStorage.getItem('userId'),
                  AsyncStorage.getItem('nome'),
              ]);

              setUserType(userTypeStored);
              setUserEmail(emailStored);
              setUserPhoto(photoStored);
              setUserId(userIdStored);
              setNome(nomeStored);

              if (emailStored && userTypeStored) {
                  setUser({ email: emailStored, userType: userTypeStored, photo: photoStored || undefined });
              }
              setLoading(false);
          } catch (error) {
              console.error('Erro ao obter dados do AsyncStorage:', error);
              setLoading(false);
          }
      };


      return (
          <DrawerNavigator.Navigator
              // Usa um componente customizado para o conteúdo da gaveta
              drawerContent={(props) => <CustomDrawerContent {...props} />}
              screenOptions={({ navigation }) => ({
                  // Estilos da Gaveta Lateral
                  drawerStyle: {
                      backgroundColor: '#d2b48c', // Cor de fundo da gaveta
                      width: 240,
                  },
                  drawerActiveTintColor: Colors[colorScheme].tint,
                  drawerInactiveTintColor: Colors[colorScheme].text,
                  
                  // Botão de Menu (hambúrguer) no header
                  headerLeft: () => (
                      <Pressable
                          onPress={async () => {
                              // Recarrega os dados do usuário ANTES de abrir o Drawer
                              await loadUserData(); 
                              navigation.toggleDrawer();
                          }}
                          style={{ marginLeft: 15 }}
                      >
                          <Ionicons name="menu" size={28} color={Colors[colorScheme ?? 'light'].tint} />
                      </Pressable>
                  ),
              })}
          >
              {/* --- ROTA PRINCIPAL: HOME (Usa o Tab Navigator) --- */}
              <DrawerNavigator.Screen
                  name="Home"
                  component={Tabs} // Renderiza o Navegador de Abas
                  options={{
                      // Título personalizado com logo
                      headerTitle: () => (
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                              <Image
                                  source={require('../../assets/images/logoteste01.jpg')} 	 /* Imagem logo */
                                  style={{
                                      width: 45,
                                      height: 45,
                                      marginRight: 8,
                                      borderRadius: 20,
                                  }}
                                  resizeMode="contain"
                              />
                              <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>
                                  PEÇA MANIA 		
                              </Text> 	
                          </View>
                      ),
                      headerTitleAlign: 'center',
                      headerTintColor: '#fff',
                      // Background do Header
                      headerBackground: () => (
                          <LinearGradient
                              colors={['#A67B5B', '#c78e37ff']}
                              style={{ flex: 1 }}
                              start={[0, 0]}
                              end={[1, 0]}
                          />
                      ),
                      drawerIcon: ({ color }) => (
                          <Ionicons name="home-outline" size={28} color={color} />
                      ),
                  }}
              />

              {/* --- ROTAS DE NÃO LOGADO (userType !== '0' e userType !== '1') --- */}
              {userType !== '0' && userType !== '1' && (
                  <>
                      <DrawerNavigator.Screen
                          name="Login"
                          component={LoginScreen}
                          options={{
                              title: 'Login',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="log-in-outline" size={28} color={color} />
                              ),
                          }}
                      />

                      <DrawerNavigator.Screen
                          name="RegistroUser"
                          component={RegistroUser}
                          options={{
                              title: 'Cadastro de Usuário',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="person-add-outline" size={28} color={color} />
                              ),
                          }}
                      />

                  </>
              )}

              {/* --- ROTAS DE ADMINISTRADOR (userType === '0') --- */}
              {userType === '0' && (
                  <>
                      <DrawerNavigator.Screen
                          name="GerenciamentoUser"
                          component={GerenciamentoUser}
                          options={{
                              title: 'Gerenciamento de Usuários',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="people" size={28} color={color} />
                              ),
                          }}
                      />
                      <DrawerNavigator.Screen
                          name="GerenciamentoAgendamento"
                          component={GerenciamentoAgendamento}
                          options={{
                              title: 'Gerenciamento de Agendamento',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="calendar-outline" size={28} color={color} />
                              ),
                          }}
                      />

                      <DrawerNavigator.Screen
                          name="GerenciamentoServico"
                          component={GerenciamentoServico}
                          options={{
                              title: 'Gerenciamento de Serviço',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="construct-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      <DrawerNavigator.Screen
                          name="Relatorio"
                          component={Relatorio}
                          options={{
                              title: 'Relatório',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="document" size={28} color={color} />
                              ),
                          }}
                      />
                      
                      {/* Opções de Segurança (Comum a Adm e Usuário Comum) */}
                      <DrawerNavigator.Screen
                          name="AlterarSenha"
                          component={AlterarSenhaScreen}
                          options={{
                              title: 'Alterar Senha',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="key-outline" size={28} color={color} />
                              ),
                          }}
                      />

                      <DrawerNavigator.Screen
                          name="RedefinirSenha"
                          component={RedefinirSenhaScreen}
                          options={{
                              title: 'Redefinir Senha',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="lock-open-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      
                      {/* Rota de Logout (Comum a Adm e Usuário Comum) */}
                      <DrawerNavigator.Screen
                          name="Sair"
                          options={{
                              title: 'Sair',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="log-out-outline" size={28} color={color} />
                              ),
                          }}
                          component={() => null} // Componente vazio, a ação está no listener
                          listeners={({ navigation }) => ({
                              focus: () => {
                                  handleLogout(); 		// Chama a função de logout
                                  navigation.closeDrawer(); 	// Fecha o drawer
                              },
                          })}
                      />

                  </>
              )}

              {/* --- ROTAS DE CLIENTE (userType === '1') --- */}
              {userType === '1' && (
                  <>
                      <DrawerNavigator.Screen
                          name="GerenciamentoAgendamentoUser"
                          component={GerenciamentoAgendamentoUser}
                          options={{
                              title: 'Gerenciamento de Agendamento',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="calendar-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      <DrawerNavigator.Screen
                          name="CadastroAtendimento"
                          component={CadastroAtendimento}
                          options={{
                              title: 'CadastroAtendimento',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="person-add-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      
                      {/* Opções de Segurança (Comum a Adm e Usuário Comum) */}
                      <DrawerNavigator.Screen
                          name="AlterarSenha"
                          component={AlterarSenhaScreen}
                          options={{
                              title: 'Alterar Senha',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="key-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      <DrawerNavigator.Screen
                          name="RedefinirSenha"
                          component={RedefinirSenhaScreen}
                          options={{
                              title: 'Redefinir Senha',
                              headerBackground: () => (
                                  <LinearGradient
                                      colors={['#A67B5B', '#5C4033']}
                                      style={{ flex: 1 }}
                                      start={[0, 0]}
                                      end={[1, 0]}
                                  />
                              ),
                              headerTintColor: '#fff',
                              drawerIcon: ({ color }) => (
                                  <Ionicons name="lock-open-outline" size={28} color={color} />
                              ),
                          }}
                      />
                      
                      {/* Rota de Logout (Comum a Adm e Usuário Comum) */}
                      <DrawerNavigator.Screen
                          name="Sair"
                          options={{
                              title: 'Sair',
                              drawerIcon: ({ color }) => <Ionicons name="log-out-outline" size={28} color={color} />,
                          }}
                          listeners={{
                              focus: () => {
                                  console.log('userType:', userType); // Log de verificação (opcional)
                                  handleLogout();
                              },
                          }}
                          component={() => null} // Componente vazio, a ação está no listener
                      />
                  </>
              )}
          </DrawerNavigator.Navigator>
      );
  }

  // --- ESTILOS ---
  const styles = StyleSheet.create({
      headerGradient: {
          flex: 1,
      },
      headerTitleContainer: {
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          justifyContent: 'center',
          alignItems: 'center',
      },
      logo: {
          width: 40,
          height: 40,
      },
      container: {
          flex: 1,
          backgroundColor: '#f0f0f0',
      },

      headerTitleText: {
          color: '#fff',
          fontSize: 18,
          fontWeight: 'bold',
      },
  });