import { createFileRoute } from "@tanstack/react-router"
import { Button } from "@workspace/ui/components/button"
import { toast } from "@workspace/ui/components/sonner"

export const Route = createFileRoute("/_layout/feed")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <Button
        onClick={() => {
          const promise = new Promise<{ name: string }>((resolve) => {
            setTimeout(() => {
              resolve({ name: "My toast" })
            }, 5000)
          })

          toast.promise(promise, {
            loading: "Loading...",
            success: (data) => `Success: ${data.name}`,
            error: (data) => `Error: ${data.name}`,
          })
        }}
      >
        Toaster
      </Button>
      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure, commodi
      fugiat distinctio rem aliquam porro ut ex aperiam eius neque at fugit vel
      nemo ab cum facilis reiciendis expedita quas. Itaque, obcaecati? Soluta
      autem ex nisi veniam consequuntur ab aperiam a molestiae dolorem nulla
      officia totam possimus repellat nesciunt quo recusandae doloribus
      perferendis fugiat magnam, illum deleniti cum eius ipsa. Veritatis nihil
      ea similique, voluptatem dolorem quasi, eaque dolorum ducimus sunt quod
      consequatur dolore, possimus doloribus odit! Neque autem fugiat obcaecati
      nobis necessitatibus? Quis blanditiis quisquam doloribus at eius
      exercitationem! Officiis soluta necessitatibus, rerum animi deleniti
      recusandae doloremque. Nemo in ullam cumque veritatis! Corporis quasi
      reprehenderit eaque eum harum, ullam rerum eveniet repudiandae maxime
      voluptas eos ipsam obcaecati, deleniti saepe! Voluptatibus, soluta nostrum
      eaque hic non nulla fugiat corrupti atque dolore similique. Placeat, rerum
      quas laborum necessitatibus commodi harum aperiam reiciendis corrupti
      modi? Aperiam porro deserunt error praesentium sunt provident! Natus
      consectetur ad iusto repellat. Id quas quo veniam ipsum alias eum, tempora
      non labore aspernatur perspiciatis temporibus odit. Atque ipsum cum
      eveniet expedita dolorem. Repellat rem facere assumenda earum. Accusamus
      debitis cumque consequuntur architecto esse, delectus id vitae eum
      laudantium quos, maiores obcaecati voluptatum molestiae fuga ipsa dolore
      vel soluta illo ab corporis similique dolor dolorum consectetur! Rerum,
      debitis. Eveniet consequatur quam, perferendis molestiae placeat, ad,
      deleniti sint vel saepe quas iure odit voluptatum blanditiis illo
      doloribus amet dicta a repellat odio sed eos ea cumque voluptate
      consectetur. Exercitationem. Odio ad quisquam tenetur aperiam doloribus!
      Voluptatibus accusantium totam unde magnam in molestias ea ratione, quod
      dolores consectetur ducimus libero error sapiente eligendi natus sequi
      tenetur cumque esse, doloribus laudantium? Praesentium, eos.
      Necessitatibus tempora quaerat rerum commodi id tenetur eius cupiditate
      accusantium eligendi quos nisi ut autem nihil assumenda, cumque aliquid
      temporibus corrupti minus hic, quam eveniet. Ipsum, numquam ea! Aliquid
      nisi obcaecati neque tenetur vel totam ullam veniam rem? Nostrum nulla
      rerum numquam non voluptatem ea reiciendis hic sed repellat unde voluptas
      suscipit odio, vel debitis? Natus, ad molestiae. Explicabo earum
      laboriosam, beatae et officia at nisi in quis odit. Modi rem sit nostrum
      sapiente qui, error eveniet vero hic nemo nesciunt molestias fugit non,
      repellendus id aperiam suscipit! Voluptatem possimus ipsam quia corporis
      perspiciatis accusantium! Commodi animi sunt modi nam minus voluptas
      similique exercitationem officiis. Dolores corrupti, amet tempora
      praesentium blanditiis accusamus, tenetur perferendis hic, reprehenderit
      voluptate nisi. Iure asperiores nulla odio ullam minus vitae quasi sed
      esse, saepe non quibusdam nam voluptate unde accusamus assumenda dolor
      exercitationem alias ratione cupiditate error enim distinctio molestias
      consequatur magni! Esse. Eius quos tempora nisi at pariatur doloribus
      velit nulla a natus animi saepe et voluptates maxime deleniti qui debitis
      labore consequatur necessitatibus, aspernatur incidunt maiores iusto.
      Soluta perspiciatis impedit nisi. Cum blanditiis enim ducimus. Quae
      exercitationem ducimus deserunt soluta rem hic beatae, suscipit architecto
      aliquam ea praesentium a sapiente eveniet aspernatur. Officia aliquam
      incidunt quasi, possimus corrupti itaque quos vitae. Praesentium, suscipit
      ipsam! Cupiditate quisquam ad aut? Tempora nesciunt qui cumque! Magni
      doloremque neque, ipsum soluta recusandae ratione cumque obcaecati illum
      nobis maxime quisquam dolorem ab facilis laboriosam, eveniet est? Magni,
      officia. Tempora ipsam, expedita nesciunt molestiae ab beatae ipsum
      ducimus nobis qui aperiam aspernatur facilis soluta, accusantium natus,
      quisquam placeat facere. Magni minima tempore, ipsam officiis debitis sint
      labore? Reprehenderit consectetur doloremque atque ipsum maiores. Est
      unde, quae quos libero quod nisi, sed porro, quibusdam facere sint cumque
      repellat. Nihil aliquid veritatis quos dolor magni. Voluptates et
      laudantium architecto. Iure odio commodi deserunt sunt animi ut natus,
      dolore nobis quaerat provident optio officiis inventore sed. Dolor
      voluptatum soluta quos quo, veritatis quod earum possimus expedita unde,
      necessitatibus dignissimos ipsam.
    </div>
  )
}
