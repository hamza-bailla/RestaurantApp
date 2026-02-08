import { Injectable, UnauthorizedException, BadRequestException,InternalServerErrorException,ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  

  // Connexion : Comparaison directe des chaînes de caractères
  async login(email: string, pass: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    // On vérifie si l'utilisateur existe ET si le mot de passe est identique
    if (!user || user.password !== pass) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const { password, ...result } = user;
    return {
      message: 'Connexion réussie',
      user: result,
    };
  }

  async register(data: any) {
  // Optionnel : Hachage du mot de passe ici plus tard
  try{
    return this.prisma.user.create({
    data: {
      email: data.email,
      password: data.password,
      name: data.name,
      phone: data.phone,
      address: data.address,
      role: 'CLIENT', // On force le rôle CLIENT par sécurité
    },
  });

  }catch(error){
    // Si l'erreur est le code P2002 (doublon)
    if (error.code === 'P2002') {
      throw new ConflictException("Cet email est déjà utilisé !"); 
      // Cela renvoie une erreur propre (Code HTTP 409) au frontend
    }
    
    // Si c'est un autre problème (ex: connexion Postgres coupée)
    throw new InternalServerErrorException("Erreur de connexion à la base de données");
  }
  
  
}






async getProfileByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { 
        email: email 
      },
      
    });
    
  }

}