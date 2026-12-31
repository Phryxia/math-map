# 반복 강제법

# 개요

**반복 강제법(iterated forcing)** 은 [강제법](forcing.md)으로 모형을 넓히는 일을 여러 번, 때로는 초한 번 되풀이하는 구성이다. 자연수에서 자연수로 가는 함수 가운데, 모형의 모든 함수를 최종 지배(eventually dominate)하는 함수, 곧 유한 개의 자리를 빼고 늘 더 큰 함수 하나를 더하는 강제법이 있다. 그런데 넓어진 모형에는 새 함수들이 생겨, 그것들보다 결국 커지는 함수를 얻으려면 같은 단계를 다시 써야 한다. 반복 강제법은 이런 단계들을 하나의 강제법으로 묶고, 무한 단계에서 조건을 어떻게 모을지 정해 원하는 성질이 끝까지 보존되게 한다. 같은 문제는 ccc 순서 전체에 대한 필터를 원할 때도 생기고, 직관 절은 그 경우를 따라간다.

# 직관

[Martin 의 공리](martins-axiom.md)는 $2^{\aleph_0}$ 보다 작은 모든 기수 $\kappa$ 와 모든 ccc(countable chain condition, 가산 반사슬 조건) [부분순서](partial-orders.md) $\mathbb Q$ 에 대해, $\mathbb Q$ 의 조밀집합 $\kappa$ 개를 모두 만나는 필터가 있다는 명제다. 한 번의 강제법은 미리 고른 순서 하나에 대해 그런 필터를 준다.

$V$ 에서 ccc 순서 $\mathbb P$ 로 강제해 얻은 일반 필터를 $G_0$ 이라 한다. 확대 모형 $V\lbrack G_0\rbrack$ 에는 $V$ 에 없던 ccc 순서 $\mathbb Q$ 가 새로 생긴다. 그것들에 대한 필터는 아직 없으므로 $V\lbrack G_0\rbrack$ 에서 $\mathbb Q$ 로 다시 강제해 일반 필터 $G_1$ 을 얻는다. 그러면 $V\lbrack G_0\rbrack\lbrack G_1\rbrack$ 에 또 새 ccc 부분순서가 생긴다. 한 번으로 끝나지 않는다.

두 번 강제한 것은 $V$ 에서 한 번 강제한 것으로 쓸 수 있다. $\mathbb Q$ 는 $V$ 에 없지만, $\mathbb Q$ 를 가리키는 $\mathbb P$ 의 이름(name) $\dot{\mathbb Q}$ 는 $V$ 에 있다. 조건을 쌍 $(p,\dot q)$ 로 두는 순서를 $V$ 에서 정의하면, 그 순서의 확대 모형(generic extension)이 $V\lbrack G_0\rbrack\lbrack G_1\rbrack$ 이다. 이 묶음을 되풀이하면 유한 번의 단계는 모두 한 번의 강제법이 된다.

단계를 $\omega_2$ 번 쌓으려면 극한 단계에서 조건이 무엇인지를 정해야 한다. 조건을 좌표마다 값을 주는 함수로 보면 극한 단계에서 좌표가 무한히 많고, 무한한 좌표에서 자명하지 않은 값을 허용할지를 골라야 한다. 유한 개만 허용하면 각 단계가 ccc 일 때 반복 전체도 ccc 다. 가산 개를 허용하면 ccc 가 남는다는 보장은 없지만, $\aleph_1$ 을 보존하는 성질인 properness 는 남는다. $\omega_2$ 번 반복하는 까닭은 연속체를 $\aleph_2$ 로 키우면서 처리할 순서를 모두 처리하기 위해서다.

# 정의

## 두 단계 반복

$\mathbb P$ 가 강제 순서이고, $\dot{\mathbb Q}$ 가 최대원 $\dot{\mathbb 1}$ 을 가진 강제 순서임을 $\mathbb P$ 가 강제하는 이름이면, **두 단계 반복(two-step iteration)** 은 다음과 같다. 이름 전체는 집합이 아니므로 $\dot q$ 를 $\dot{\mathbb Q}$ 의 정의역 $\mathrm{dom}(\dot{\mathbb Q})$ 에서 고른다.

$$
\mathbb P\ast\dot{\mathbb Q}=\lbrace(p,\dot q)\thinspace\colon\thinspace p\in\mathbb P,\thickspace \dot q\in\mathrm{dom}(\dot{\mathbb Q}),\thickspace p\Vdash\dot q\in\dot{\mathbb Q}\rbrace
$$

이고 순서는 $(p',\dot q')\le(p,\dot q)$ 를 $p'\le p$ 와 $p'\Vdash\dot q'\le\dot q$ 로 정의한다.

$\mathbb P$ 와 $\mathbb Q$ 가 둘 다 유한 비트열 조건의 Cohen 순서이면, 유한 비트열 전체는 확대 모형에서도 같으므로 둘째 단계의 Cohen 순서는 $\check{\mathbb Q}$ 로 쓸 수 있고, 모든 $q\in\mathbb Q$ 에 대해 $\mathbb 1\Vdash\check q\in\check{\mathbb Q}$ 다. 여기서 $\check q$ 는 $q$ 의 표준 이름(canonical name)이다. 그래서 $(\lbrace (0,1)\rbrace,\check q)$ 는 $\mathbb P\ast\check{\mathbb Q}$ 의 조건이고, 첫째 새 [실수](real-numbers.md)의 $0$ 번 비트를 $1$ 로, 둘째 새 실수의 비트를 $q$ 대로 정한다.

## 길이 α 의 반복

**길이 $\alpha$ 의 반복(iteration of length $\alpha$)** 은 다음 재귀로 정한 강제 순서 $\mathbb P\_\alpha$ 다. $\mathbb P\_0$ 을 자명한 순서로 두고, 각 단계에서 강제 순서임이 $\mathbb P\_\beta$ 로 강제되는 이름 $\dot{\mathbb Q}\_\beta$ 를 하나 고른다. 모든 단계에서 $\mathbb P\_\alpha$ 의 조건을 정의역이 $\alpha$ 인 함수로 둔다. $p\in\mathbb P\_{\beta+1}$ 은 $p\restriction\beta\in\mathbb P\_\beta$ 이고 $p\restriction\beta\Vdash p(\beta)\in\dot{\mathbb Q}\_\beta$ 인 함수이고, 이것이 $\mathbb P\_\beta\ast\dot{\mathbb Q}\_\beta$ 와 같은 순서다. 극한 $\gamma$ 에서 $p\in\mathbb P\_\gamma$ 는 모든 $\beta\lt\gamma$ 에 대해 $p\restriction\beta\in\mathbb P\_\beta$ 인 함수다. 순서는 모든 $\beta$ 에 대해 $p'\restriction\beta\Vdash p'(\beta)\le p(\beta)$ 일 때 $p'\le p$ 로 둔다.

## 지지 집합

조건 $p$ 의 **지지(support)** 는 $\mathrm{supp}(p)=\lbrace\beta\thinspace\colon\thinspace p(\beta)\ne\dot{\mathbb 1}\_\beta\rbrace$ 다. 여기서 $\dot{\mathbb 1}\_\beta$ 는 $\dot{\mathbb Q}\_\beta$ 의 최대원을 가리키는 이름이다. 극한 단계의 조건을 지지가 유한인 것으로 제한한 반복이 **유한지지 반복(finite support iteration)** 이고, 가산인 것으로 제한한 반복이 **가산지지 반복(countable support iteration)** 이다.

단계마다 Cohen 순서를 쓰는 길이 $\omega$ 의 반복에서 $p(0)$ 이 $\lbrace (0,1)\rbrace$, $p(5)$ 가 $\lbrace (2,0)\rbrace$ 를 가리키고 나머지 좌표가 $\mathbb 1$ 인 조건의 지지는 $\lbrace 0,5\rbrace$ 이고, 이 조건은 유한지지 반복의 조건이다.

# 성질

## 두 단계 반복의 분해

$G$ 가 $\mathbb P\ast\dot{\mathbb Q}$ 의 일반 필터이면 $G_0=\lbrace p\thinspace\colon\thinspace\exists\dot q\thickspace (p,\dot q)\in G\rbrace$ 는 $V$ 위의 $\mathbb P$ 일반 필터이고, $G_1=\lbrace\dot q\lbrack G_0\rbrack\thinspace\colon\thinspace\exists p\thickspace (p,\dot q)\in G\rbrace$ 는 $V\lbrack G_0\rbrack$ 위의 $\dot{\mathbb Q}\lbrack G_0\rbrack$ 일반 필터다. 이때

$$
V\lbrack G\rbrack=V\lbrack G_0\rbrack\lbrack G_1\rbrack
$$

이고 역으로 그런 $G_0,G_1$ 의 쌍이 $\mathbb P\ast\dot{\mathbb Q}$ 의 일반 필터를 준다. 두 단계 반복으로 한 번 강제하는 것과 차례로 두 번 강제하는 것이 같은 모형을 준다.

## 유한지지 반복의 ccc

각 단계가 ccc 임을 앞 단계가 강제하면 유한지지 반복 전체가 ccc 다.

증명은 길이 $\alpha$ 에 대한 귀납이다. 후계 단계는 $\mathbb P$ 가 ccc 이고 $\dot{\mathbb Q}$ 가 ccc 임을 $\mathbb P$ 가 강제하면 $\mathbb P\ast\dot{\mathbb Q}$ 가 ccc 라는 사실로 넘어간다. 극한 단계에서는 조건 $\aleph_1$ 개의 지지에 [Δ 체계 보조정리](delta-system-lemma.md)를 써서 뿌리 $r$ 을 공유하는 $\aleph_1$ 개를 뽑는다. $r$ 이 유한이므로 $r\subseteq\beta$ 인 $\beta\lt\alpha$ 가 있고, 귀납 가정으로 $\mathbb P\_\beta$ 가 ccc 이므로 두 조건의 $\beta$ 아래 부분이 양립한다. $\beta$ 위에서는 지지가 겹치지 않으므로 두 조건을 그대로 이어 붙인다.

## 가산지지 반복과 properness

가산지지 반복에서는 ccc 가 남는다는 보장이 없다. [properness](proper-forcing.md) 는 남는다. Shelah 의 반복 정리(Shelah's iteration theorem)에 따르면 각 단계가 proper 임을 앞 단계가 강제하면 가산지지 반복 전체가 proper 이고, 따라서 $\aleph_1$ 이 보존된다[^1].

각 단계가 새 실수를 더하는 길이 $\omega_2$ 의 가산지지 반복은 $\aleph_1$ 을 보존하면서 [연속체 가설](continuum-hypothesis.md)을 깬다. 그래서 Laver 강제법처럼 ccc 가 아니지만 proper 인 순서를 반복해야 하는 무모순성 증명에 쓰인다.

## 반복의 길이와 연속체의 크기

바탕 모형에서 $2^{\aleph_1}=\aleph_2$ 이고 각 단계의 순서가 크기 $\aleph_1$ 이하이며 반복이 $\aleph_1$, $\aleph_2$ 를 보존하면, 확대에서 $2^{\aleph_0}=\aleph_2$ 다. 아래쪽 한계는 단계마다 더한 새 실수 $\aleph_2$ 개에서 나온다. 위쪽 한계는 실수를 가리키는 좋은 이름(nice name)이 $\aleph_2$ 개뿐이라는 데서 나온다.

단계마다 처리할 순서는 부기 함수(bookkeeping function)로 배정한다. Martin 의 공리는 크기 $\aleph_1$ 이하의 ccc 순서만 확인해도 되고, 반복이 ccc 이며 $\omega_2$ 의 공종도가 $\omega_1$ 보다 크므로, 최종 모형의 그런 순서는 모두 어떤 중간 모형에 이미 들어 있다. 부기 함수는 그 순서의 이름이 모두 어느 단계엔가 배정되게 한다.

# 활용

- Martin 의 공리: Solovay 와 Tennenbaum 은 ccc 순서를 유한지지로 반복해, Martin 의 공리가 성립하고 $2^{\aleph_0}$ 이 주어진 정칙 기수인 모형을 얻었다[^2]. 길이 $\omega_2$ 로 반복하면 $2^{\aleph_0}=\aleph_2$ 다. 유한지지 반복이 ccc 이므로 모든 기수가 보존된다.
- [Borel 추측](borel-conjecture.md): Laver 는 바탕 모형의 모든 함수를 최종 지배하는 실수를 더하는 [Laver 강제법](laver-forcing.md)을 가산지지로 $\omega_2$ 번 반복해, 모든 [강 측도 영집합](strong-measure-zero.md)이 가산인 모형을 얻었다[^3]. 최종 모형의 크기 $\aleph_1$ 인 실수 집합은 어떤 중간 단계에 이미 있고, 그 뒤에 더해진 Laver 실수가 그 집합이 강 측도 영이 아님을 보인다.
- [Suslin 문제](suslin-problem.md): $\mathrm{MA}(\aleph_1)$ 에서 Suslin 가설(Suslin hypothesis)이 따라 나오므로, 위 반복은 Suslin 가설의 무모순성도 준다.
- [무작위 실수 강제법](random-real-forcing.md): 양의 측도를 갖는 Borel 집합들을 측도 영인 차이로 묶은 순서다. 이 순서를 반복하면 Lebesgue [측도](measure.md)에 관한 [기수 불변량](cardinal-characteristics.md)과 [Baire 범주](baire-category.md)에 관한 기수 불변량이 서로 다른 모형을 얻는다.

[^1]: Saharon Shelah, *Proper and Improper Forcing*, 2nd ed., Cambridge University Press (2017 재판), ISBN 9781107168367, II–III 장.

[^2]: R. M. Solovay and S. Tennenbaum, "Iterated Cohen Extensions and Souslin's Problem", Annals of Mathematics 94 (1971), 201–245, https://www.jstor.org/stable/1970860

[^3]: Richard Laver, "On the consistency of Borel's conjecture", Acta Mathematica 137 (1976), 151–169, DOI 10.1007/BF02392416.

# 연관 문서

## 선수지식

- [강제법](forcing.md)

## 더 알아보기

- [Proper 강제법](proper-forcing.md)
- [Borel 추측](borel-conjecture.md)

#set_theory #logic #foundations #measure_theory
