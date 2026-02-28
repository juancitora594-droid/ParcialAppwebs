using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace backend_api.Models
{
    [Table("Departamentos")]
    public class Departamento
    {
        [Key]
        [Column("departamento_id")]
        public int DepartamentoId { get; set; }

        [Required]
        [MaxLength(100)]
        [Column("nombre")]
        public string Nombre { get; set; } = string.Empty;

        [MaxLength(150)]
        [Column("ubicacion")]
        public string? Ubicacion { get; set; }

        [MaxLength(100)]
        [Column("jefe_departamento")]
        public string? JefeDepartamento { get; set; }

        [MaxLength(20)]
        [Column("extension")]
        public string? Extension { get; set; }

        [JsonIgnore]
        public ICollection<Asignacion> Asignaciones { get; set; } = new List<Asignacion>();
    }
}
