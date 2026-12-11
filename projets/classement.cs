using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TP2
{
    internal class Program
    {
        static void Main(string[] args)
        {

            Console.Write("Avez-vous gagné ? (o/n) : ");
            string gagne = Console.ReadLine();

            Console.Write("Nombre de kills : ");
            int kills = int.Parse(Console.ReadLine());

            if (gagne == "o" && kills >= 10)
            {
                Console.WriteLine("Performance MVP ! +50 points bonus");
            }

            Console.Write("Score Bleu : ");
            int bleu = int.Parse(Console.ReadLine());

            Console.Write("Score Rouge : ");
            int rouge = int.Parse(Console.ReadLine());

            if (bleu > rouge)
            {
                Console.WriteLine("L'équipe Bleue remporte la manche !");
            }
            else
            {
                Console.WriteLine("L'équipe Rouge remporte la manche !");
            }

            if (bleu > rouge)
            {
                Console.WriteLine("Bleu gagne !");
            }
            else
            {
                if (rouge > bleu)
                {
                    Console.WriteLine("Rouge gagne !");
                }
                else
                {
                    Console.WriteLine("Manche nulle, égalité parfaite !");
                }
            }

            Console.WriteLine("Points de classement : ");
            int points = int.Parse(Console.ReadLine());

            int palier = points / 1000;

            switch (palier)
            {
                case 0:
                    Console.WriteLine("Rang : Bronze");
                    break;

                case 1:
                    Console.WriteLine("Rang : Argent");
                    break;

                case 2:
                    Console.WriteLine("Rang : Or");
                    break;
                    
                case 3:
                    Console.WriteLine("Rang : Platine");
                    break;

            }
        }
        }
}
    
        