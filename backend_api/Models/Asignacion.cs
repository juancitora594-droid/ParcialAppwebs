using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_api.Models
{
    [Table("Asignaciones")]
    public class Asignacion
    {
        [Key]
        [Column("asignacion_id")]
        public int AsignacionId { get; set; }

        [Required]
        [Column("empleado_id")]
        public int EmpleadoId { get; set; }

        [Required]
        [Column("departamento_id")]
        public int DepartamentoId { get; set; }

        [Required]
        [MaxLength(100)]
        [Column("cargo")]
        public string Cargo { get; set; } = string.Empty;

        [Column("fecha_asignacion")]
        public DateTime FechaAsignacion { get; set; } = DateTime.Now;

        [Column("fecha_fin")]
        public DateTime? FechaFin { get; set; }

        [MaxLength(20)]
        [Column("estado")]
        public string Estado { get; set; } = "Activo";

        [MaxLength(250)]
        [Column("observaciones")]
        public string? Observaciones { get; set; }

        [ForeignKey("EmpleadoId")]
        public Empleado? Empleado { get; set; }

        [ForeignKey("DepartamentoId")]
        public Departamento? Departamento { get; set; }
    }
}
