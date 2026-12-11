using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace tp3
{
    internal class Program
    {
        
        static void Main()
        {
            string nom;
            string prenom;

            double cultureGenerale;
            double anglais;
            double maths;
            double cejm;
            double informatique;
            double projet;
            double moyenne;

            Console.WriteLine("===== RELEVE DE NOTES BTS SIO =====");
            Console.WriteLine();

            Console.Write("Nom : ");
            nom = Console.ReadLine();

            Console.Write("Prenom : ");
            prenom = Console.ReadLine();

            Console.WriteLine();
            Console.WriteLine("Entrez les notes :");

            Console.Write("Culture generale : ");
            cultureGenerale = Convert.ToDouble(Console.ReadLine());

            Console.Write("Anglais : ");
            anglais = Convert.ToDouble(Console.ReadLine());

            Console.Write("Mathematiques : ");
            maths = Convert.ToDouble(Console.ReadLine());

            Console.Write("CEJM : ");
            cejm = Convert.ToDouble(Console.ReadLine());

            Console.Write("Informatique : ");
            informatique = Convert.ToDouble(Console.ReadLine());

            Console.Write("Projet : ");
            projet = Convert.ToDouble(Console.ReadLine());

            moyenne = (cultureGenerale + anglais + maths +
                       cejm + informatique + projet) / 6;

            Console.WriteLine();
            Console.WriteLine("===== RESULTAT =====");
            Console.WriteLine("Nom : " + nom);
            Console.WriteLine("Prenom : " + prenom);
            Console.WriteLine("Moyenne : " + moyenne.ToString("0.00") + " / 20");

            if (moyenne < 8)
            {
                Console.WriteLine("Decision : Redoublement");
            }
            else if (moyenne < 10)
            {
                Console.WriteLine("Decision : Rattrapage");
            }
            else
            {
                Console.WriteLine("Decision : Admis");
            }
        }
    }
}
