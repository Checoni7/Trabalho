  import { Feather, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

  export default function ProfileScreen() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scroll}>
          
          <View style={styles.header}>
            <Image 
              source={require('../assets/images/FOTO.jpeg')}
              style={styles.avatar} 
            />
            <View style={styles.headerTextContainer}>
              <Text style={styles.name}>Mateus Checoni Cardoso</Text>
              <Text style={styles.username}>MateusCheconi · he/him</Text>
            </View>
          </View>

     
          <TouchableOpacity style={styles.statusButton}>
            <View style={styles.statusLeft}>
              <Feather name="smile" size={16} color="#8b949e" />
              <Text style={styles.statusText}>Definir seu status</Text>
            </View>
            <Feather name="edit-2" size={16} color="#8b949e" />
          </TouchableOpacity>

          <Text style={styles.bio}>
            Estudante UMFG
          </Text>

        
          <View style={styles.infoSection}>
            <InfoItem icon={<Octicons name="organization" size={16} color="#8b949e" />} text="@Log-Sistemas" isBold />
            <InfoItem icon={<Feather name="link" size={16} color="#8b949e" />} text="https://www.mateuscheconi.com.br/" isBold />
            <InfoItem icon={<Feather name="mail" size={16} color="#8b949e" />} text="mateus.checoni.cardoso@gmail.com" isBold />
            <InfoItem icon={<MaterialCommunityIcons name="linkedin" size={16} color="#8b949e" />} text="in/mateus-checoni" isBold />
            <InfoItem icon={<Feather name="instagram" size={16} color="#8b949e" />} text="Mateus_Checoni" isBold />
          </View>

        \
          <View style={styles.followersSection}>
            <Feather name="users" size={16} color="#8b949e" />
            <Text style={styles.followersText}>
              <Text style={{fontWeight: 'bold', color: '#c9d1d9'}}>200</Text> seguidores · <Text style={{fontWeight: 'bold', color: '#c9d1d9'}}>100</Text> seguindo
            </Text>
          </View>

        
          <View style={styles.readmeSection}>
            <Text style={styles.readmeTitle}>MateusCheconi/ReadMe.md</Text>
            <View style={styles.readmePlaceholder}>
              <Text style={{color: '#8b949e', textAlign: 'center', marginTop: 60}}>Gráfico de Commits</Text>
            </View>
          </View>

        </ScrollView>


        <View style={styles.bottomNav}>
          <NavItem icon={<Feather name="home" size={24} color="#8b949e" />} label="Home" />
          <NavItem icon={<Feather name="inbox" size={24} color="#8b949e" />} label="Inbox" />
          <NavItem icon={<Octicons name="telescope" size={24} color="#8b949e" />} label="Explorar" />
          <NavItem 
            icon={<Image source={require('../assets/images/FOTO.jpeg')} style={styles.navAvatar} />} 
            label="Perfil" 
            isActive 
          />
        </View>
      </SafeAreaView>
    );
  }


  const InfoItem = ({ icon, text, isBold }: { icon: any, text: string, isBold?: boolean }) => (
    <View style={styles.infoItem}>
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={[styles.infoText, isBold && styles.boldText]}>{text}</Text>
    </View>
  );

  const NavItem = ({ icon, label, isActive }: { icon: any, label: string, isActive?: boolean }) => (
    <TouchableOpacity style={styles.navItem}>
      {icon}
      <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>{label}</Text>
    </TouchableOpacity>
  );


  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0d1117' },
    scroll: { flex: 1, paddingHorizontal: 16 },
    header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 16 },
    avatar: { width: 70, height: 70, borderRadius: 35, marginRight: 16 },
    headerTextContainer: { flex: 1 },
    name: { color: '#c9d1d9', fontSize: 20, fontWeight: 'bold' },
    username: { color: '#8b949e', fontSize: 16 },
    statusButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderColor: '#30363d', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 16 },
    statusLeft: { flexDirection: 'row', alignItems: 'center' },
    statusText: { color: '#c9d1d9', marginLeft: 8 },
    bio: { color: '#c9d1d9', fontSize: 15, marginBottom: 16 },
    infoSection: { marginBottom: 16 },
    infoItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    iconContainer: { width: 24, marginRight: 8 },
    infoText: { color: '#c9d1d9', fontSize: 14 },
    boldText: { fontWeight: 'bold' },
    followersSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
    followersText: { color: '#8b949e', marginLeft: 8 },
    readmeSection: { borderTopWidth: 1, borderColor: '#30363d', paddingTop: 16, marginBottom: 100 },
    readmeTitle: { color: '#c9d1d9', fontWeight: 'bold', marginBottom: 12 },
    readmePlaceholder: { height: 150, backgroundColor: '#161b22', borderRadius: 6, borderWidth: 1, borderColor: '#30363d' },
    bottomNav: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#161b22', paddingVertical: 10, position: 'absolute', bottom: 0, width: '100%', borderTopWidth: 1, borderColor: '#30363d' },
    navItem: { alignItems: 'center' },
    navLabel: { color: '#8b949e', fontSize: 10, marginTop: 4 },
    navLabelActive: { color: '#58a6ff' },
    navAvatar: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#58a6ff' }
  });