# Proper 강제법

# 개요

**Proper 강제법(proper forcing)** 은 집합론의 모형에 새 집합을 더하는 [강제법](forcing.md) 가운데, 셀 수 없는 가장 작은 무한 기수 $\aleph_1$ 을 셀 수 있게 만들지 않는 넓은 부류다. Cohen 강제법, Laver 강제법처럼 새 [실수](real-numbers.md)를 하나 더하는 여러 강제법은 한 번 쓸 때 이 조건을 지키지만, 같은 일을 $\omega_2$ 번 되풀이하면 되풀이하는 방법에 따라 $\aleph_1$ 이 셀 수 있게 무너질 수 있다. Proper 강제법은 셀 수 있는 부분모형마다 그 모형에 대한 일반 조건이 있다는 성질로 정의되고, 이 성질이 [반복 강제법](iterated-forcing.md)의 가산지지 반복에서 보존되므로 반복을 끝까지 해도 $\aleph_1$ 이 그대로 남는다.

# 직관

[Borel 추측](borel-conjecture.md)의 무모순성 증명은 [Laver 강제법](laver-forcing.md) $\mathbb L$ 을 가산지지(countable support)로 $\omega\_2$ 번 반복한다. 반복이 $\omega\_1$ 을 가산으로 붕괴시키면 "모든 [강 측도 영집합](strong-measure-zero.md)이 가산" 이라는 결론이 뜻을 잃는다. 반복 전체가 $\aleph\_1$ 을 보존하는지 확인해야 한다.

유한지지(finite support) 반복에서 $\aleph\_1$ 이 보존된다는 정리를 쓰려면 각 단계가 가산 반사슬 조건(countable chain condition, ccc)을 만족해야 한다. 서로 양립하지 않는 조건들의 집합을 반사슬(antichain)이라 하고, ccc 는 모든 반사슬이 가산이라는 조건이다. $\mathbb L$ 의 조건은 줄기 위의 모든 분기점에서 후계자가 무한히 많은 나무다.

무한집합 $A\subseteq\omega$ 에 대해 $A$ 의 원소로만 이루어진 유한 수열 전체를 $T\_A$ 라 하면 $T\_A$ 는 모든 마디의 후계자가 $A$ 인 Laver 나무다. $A\cap B$ 가 유한이면 $T\_A\cap T\_B$ 의 모든 마디의 후계자가 유한집합 $A\cap B$ 안에 있으므로, $T\_A\cap T\_B$ 는 Laver 나무를 담지 않고 두 조건은 양립하지 않는다. 쌍마다 교집합이 유한한 무한집합을 $\omega$ 안에서 $2^{\aleph\_0}$ 개 고를 수 있으므로 $\mathbb L$ 에는 비가산 반사슬이 있다.

조건의 가산 감소열(decreasing sequence)이 언제나 하계(lower bound)를 가지면 확대 모형에 $\omega$ 에서 $V$ 로 가는 새 함수가 없고, 따라서 $\omega\_1$ 이 보존된다. 이 조건을 가산 닫힘(countably closed)이라 한다. $\mathbb L$ 은 Laver 실수를 더하므로 이 조건도 쓸 수 없다.

$\omega\_1$ 이 붕괴한다는 것은 확대 모형에 $\omega$ 에서 $\omega\_1^V$ 로 가는 전사 $f$ 가 생긴다는 것이다. $V$ 는 바탕 모형이다. ccc 인 순서에서는 강제법 문서의 ccc 보존 논증이 $f(n)$ 의 값 후보를 바탕 모형의 가산 집합 안에 가두고, 가산 닫힌 순서에서는 조건을 가산 번 강화해 $f$ 의 값을 모두 정한다. 둘 다 조건 하나가 바탕 모형의 가산 조각을 결정한다.

그래서 이 가산 조각을 집합 $N$ 으로 직접 잡는다. $V$ 의 가산 부분모형 $N$ 을 $f$ 의 이름과 $\mathbb P$ 를 담도록 잡고, 그 아래의 모든 일반 필터가 $N$ 에 든 조밀집합 $D$ 마다 $D\cap N$ 을 만나게 하는 조건 $q$ 를 찾는다.

그러면 $q$ 아래의 확대에서 $f$ 의 값은 $N$ 안에 머문다. $N$ 이 기본 부분모형이면 $N\cap\omega\_1$ 은 서수다. $\alpha\in N\cap\omega\_1$ 이면 $\omega$ 에서 $\alpha$ 로 가는 전사가 $N$ 에 있고, 그 값들이 모두 $N$ 에 들어 $\alpha\subseteq N$ 이기 때문이다. $N$ 이 가산이므로 이 서수 $\delta$ 는 $\omega\_1$ 미만이고, $f$ 의 치역이 $\delta$ 에 갇혀 $\omega\_1$ 로 가는 전사가 아니다. 모든 $N$ 에 대해 그런 $q$ 를 찾을 수 있는 순서를 proper 라 한다.

# 정의

## 가산 기본 부분모형

정칙(regular) 비가산 기수 $\theta$ 에 대해 $H(\theta)$ 는 추이적 폐포(transitive closure)의 크기가 $\theta$ 미만인 집합 전체다. $N\preccurlyeq H(\theta)$ 는 $N$ 이 구조 $(H(\theta),\in)$ 의 기본 부분구조라는 뜻, 곧 $N$ 의 원소에 관한 모든 논리식이 $N$ 과 $H(\theta)$ 에서 참거짓이 같다는 뜻이고, 이때 $N$ 을 기본 부분모형(elementary submodel)이라 한다. 강제 순서 $\mathbb P$ 에 대해 $\mathcal P(\mathbb P)\in H(\theta)$ 인 $\theta$ 를 고르고, $\mathbb P\in N$ 이면서 $N$ 이 가산인 $N\preccurlyeq H(\theta)$ 를 쓴다. 그런 $N$ 은 [Löwenheim–Skolem 정리](lowenheim-skolem.md)로 있다.

$\mathbb P$ 를 Cohen 순서(Cohen forcing)로 두자. 조건은 자연수에서 $\lbrace 0,1\rbrace$ 로 가는 유한 부분함수이고, $q\le p$ 는 $q\supseteq p$ 다. $\mathbb P$ 는 가산이므로, $\mathbb P\in N$ 이면 기본성으로 $\mathbb P$ 의 번호 매김이 $N$ 에 있고 $\mathbb P\subseteq N$ 이다. 반면 $N$ 이 가산이므로 $\omega\_1\not\subseteq N$ 이다.

## 일반 조건

$q\in\mathbb P$ 가 $(N,\mathbb P)$ **일반 조건(generic condition)** 이라는 것은 $N$ 에 드는 $\mathbb P$ 의 모든 극대 반사슬(maximal antichain) $A$ 에 대해 $A\cap N$ 이 $q$ 아래에서 미리조밀(predense)하다는 뜻이다[^3]. 극대 반사슬은 모든 조건과 양립하는 원소를 가진 반사슬이고, 미리조밀하다는 것은 $q$ 아래의 모든 조건이 $A\cap N$ 의 어떤 원소와 양립한다는 뜻이다. 동치로

$$
q\Vdash\dot G\cap A\cap N\ne\varnothing
$$

이 $N$ 에 드는 모든 극대 반사슬 $A$ 에 대해 성립한다. 여기서 $\dot G$ 는 일반 필터의 이름이다.

Cohen 순서에서는 $N$ 에 드는 극대 반사슬 $A$ 가 $\mathbb P\subseteq N$ 의 부분집합이므로 $A\cap N=A$ 이고, $A$ 가 극대이므로 모든 조건 아래에서 미리조밀하다. 그래서 Cohen 순서의 모든 조건이 $(N,\mathbb P)$ 일반 조건이다.

## Proper

강제 순서 $\mathbb P$ 가 **proper** 라는 것은, 위와 같이 고른 $\theta$ 와 $\mathbb P\in N\preccurlyeq H(\theta)$ 인 모든 가산 $N$ 과 모든 $p\in\mathbb P\cap N$ 에 대해 $q\le p$ 인 $(N,\mathbb P)$ 일반 조건 $q$ 가 있다는 뜻이다[^1][^3]. Jech 는 이 정의를 $\theta\gt 2^{\vert\mathbb P\vert}$ 인 충분히 큰 모든 $\theta$ 에 대해 쓴다[^3].

위의 예에서 Cohen 순서는 proper 다. $\omega\_1$ 을 셀 수 있게 만드는 Lévy 붕괴(Lévy collapse)는 proper 가 아니다(성질 절).

# 성질

## 가산 반사슬 조건

$\mathbb P$ 가 ccc 를 만족하면 proper 다.

$A\in N$ 이 극대 반사슬이면 ccc 에서 $A$ 가 가산이다. $N$ 이 기본 부분모형이고 $A$ 가 가산이므로, $A$ 를 번호 매기는 함수 $e\colon\omega\to A$ 가 $N$ 에 있고 $e(n)\in N$ 이어서 $A\subseteq N$ 이다. 그러면 $A\cap N=A$ 가 모든 조건 아래에서 미리조밀하므로 $\mathbb P$ 의 모든 조건이 $(N,\mathbb P)$ 일반 조건이다.

## 가산 닫힘

$\mathbb P$ 의 모든 가산 감소열이 하계를 가지면 $\mathbb P$ 는 proper 다.

$N$ 이 가산이므로 $N$ 에 드는 극대 반사슬이 가산 개다. 그것을 $A\_0,A\_1,\dots$ 으로 줄 세우고 $p\_0=p$ 에서 시작해 $p\_{n+1}\le p\_n$ 을 $A\_n\cap N$ 의 어떤 원소 아래로 잡는다. $p\_n\in N$ 이면, $A\_n$ 이 극대이므로 $p\_n$ 과 양립하는 $A\_n$ 의 원소와 둘의 공통 확장이 있고, $N$ 이 기본이므로 그것들을 $N$ 안에서 골라 $p\_{n+1}\in N$ 으로 잡을 수 있다. 가산 닫힘으로 $(p\_n)$ 의 하계 $q$ 를 얻고, $q$ 는 각 $A\_n\cap N$ 을 만나는 조건 아래에 있으므로 $(N,\mathbb P)$ 일반 조건이다.

ccc 와 가산 닫힘은 서로를 함의하지 않는다. Cohen 순서는 ccc 이고 가산 닫혀 있지 않으며, $\omega\_1$ 에서 $\lbrace 0,1\rbrace$ 로 가는 가산 부분함수의 순서는 가산 닫혀 있고 ccc 가 아니다. proper 는 둘을 함께 포함한다.

## ℵ₁ 보존

$\mathbb P$ 가 proper 이면 $\mathbb P$ 의 강제 확대에서 $\omega\_1^V$ 가 기수로 남는다.

$p$ 가 $\dot f$ 를 $\omega$ 에서 $\omega\_1^V$ 로 가는 전사의 이름으로 강제한다고 하자. $\mathbb P,p,\dot f$ 를 담는 가산 $N\preccurlyeq H(\theta)$ 를 잡고 $q\le p$ 를 $(N,\mathbb P)$ 일반 조건으로 잡는다. 각 $n$ 에 대해 $\dot f(n)$ 의 값을 결정하는 조건들은 조밀집합을 이루고, 기본성으로 그 안의 극대 반사슬 $A\_n$ 을 $N$ 안에서 고를 수 있다. $A\_n\cap N$ 의 원소 $a$ 가 결정하는 값은 $a$, $\dot f$, $n$ 에서 정의되므로 $N$ 에 든다. $q$ 가 $\dot G$ 를 $A\_n\cap N$ 과 만나게 하므로 $q\Vdash\dot f(n)\in N$ 이다. $N\cap\omega\_1=\delta\lt\omega\_1$ 이므로 $q$ 는 $\dot f$ 의 치역이 $\delta$ 에 든다고 강제하고, 이것은 전사에 모순이다.

더 센 형태로, 확대 모형의 가산인 서수 집합은 $V$ 에서 가산인 $V$ 의 집합에 덮인다[^3].

## 정상집합 보존

$\lbrack\lambda\rbrack^{\aleph\_0}$ 는 $\lambda$ 의 가산 무한 부분집합 전체다. 그 부분집합 $C$ 는 모든 $x\in\lbrack\lambda\rbrack^{\aleph\_0}$ 에 대해 $x\subseteq y$ 인 $y\in C$ 가 있으면 비유계(unbounded)이고, $C$ 의 원소로 된 증가하는 가산 사슬의 합집합이 늘 $C$ 에 들면 닫혀(closed) 있다. 닫히고 비유계인 집합(closed unbounded set, club) 모두와 만나는 집합을 정상집합(stationary set)이라 한다[^4]. $\omega\_1$ 에 대한 정상집합은 [Fodor 보조정리](fodor-lemma.md)에 있다.

$\mathbb P$ 가 proper 인 것은 모든 비가산 기수 $\lambda$ 에 대해 $\lbrack\lambda\rbrack^{\aleph\_0}$ 의 정상집합이 $\mathbb P$ 의 확대에서도 정상집합인 것과 동치다(Shelah)[^1][^3].

$\omega\_1$ 의 정상집합만 보존하는 것은 proper 보다 약하다. 연속체 가설 아래에서 Namba 강제법(Namba forcing)은 $\aleph\_1$ 을 보존하면서 $\omega\_2^V$ 의 공종도(cofinality)를 $\omega$ 로 만들고[^2], $\omega\_1$ 의 정상집합을 보존한다[^5]. proper 순서라면 위의 덮기 성질로 $\omega\_2^V$ 의 가산 공종 부분집합이 $V$ 의 가산 집합에 덮여야 하는데 그럴 수 없으므로, Namba 강제법은 proper 가 아니다.

## 가산지지 반복

각 단계가 proper 임을 앞 단계가 강제하면 가산지지 반복 전체가 proper 다(Shelah)[^1][^3].

증명은 반복의 길이에 대한 귀납이고, 극한 단계에서 가산 많은 좌표의 일반 조건을 융합(fusion)한다. $N$ 이 가산이므로 $N$ 에 드는 좌표가 가산 개이고 가산지지가 그 융합을 조건으로 남긴다. 유한지지 반복은 이 보존을 주지 않는다. 각 단계가 ccc 가 아닌 순서인 길이 $\omega$ 의 유한지지 반복은 $\omega\_1$ 을 붕괴시킨다[^6].

## Proper 가 아닌 순서

Lévy 붕괴 $\mathrm{Coll}(\omega,\omega\_1)$ 은 $\omega\_1$ 을 가산으로 만들므로 proper 가 아니다. $\aleph\_1$ 보존이 proper 의 필요조건이므로 $\omega\_1$ 을 붕괴시키는 모든 순서가 여기 든다.

# 활용

- 반복 강제법: 가산지지 반복의 proper 보존 정리가 ccc 가 아닌 순서를 $\omega\_2$ 번 반복하는 구성을 가능하게 한다. 유한지지 반복에서 ccc 가 하던 역할을 가산지지 반복에서 proper 가 한다.
- Laver 강제법: 순수 결정(pure decision)으로 가지를 융합해 일반 조건을 얻으므로 proper 다. Mathias 순서(Mathias forcing)도 같은 융합으로 proper 이고, 두 순서 모두 ccc 가 아니다.
- Borel 추측: Laver 강제법의 가산지지 $\omega\_2$ 반복이 $\aleph\_1$ 을 보존한다는 것이 무모순성 증명의 한 단계다.
- [Martin 의 공리](martins-axiom.md)(Martin's axiom, MA): proper 순서에 대한 $\mathrm{MA}(\aleph\_1)$ 이 PFA(proper forcing axiom)이다. Baumgartner 는 [큰 기수의 층](large-cardinal-hierarchy.md)의 초콤팩트 기수(supercompact cardinal)가 있으면 PFA 가 성립하는 확대 모형이 있음을 보였다[^3].
- [기수 불변량](cardinal-characteristics.md): 연속체의 불변량을 분리하는 모형은 ccc 가 아닌 순서의 가산지지 반복으로 얻는 경우가 많고, 그 반복의 $\aleph\_1$ 보존이 proper 에서 나온다.

[^1]: Saharon Shelah, *Proper and Improper Forcing*, 2nd ed., Springer (1998), 3장 Proper Forcing. 재판은 Cambridge University Press, ISBN 978-1-107-16836-7.

[^2]: Thomas Jech, *Set Theory*, 3rd millennium ed., Springer (2003), ISBN 978-3-540-44085-7, 정리 28.10.

[^3]: Thomas Jech, *Set Theory*, 3rd millennium ed., 31장, 정의 31.1, 보조정리 31.4, 정의 31.5, 정리 31.7, 정리 31.15, 정리 31.21, https://fa.ewi.tudelft.nl/~hart/onderwijs/set_theory/Jech/31-proper_forcing.pdf

[^4]: Thomas Jech, *Set Theory*, 3rd millennium ed., 정의 8.21, https://fa.ewi.tudelft.nl/~hart/onderwijs/set_theory/Jech/08-stationary_sets.pdf

[^5]: arXiv:2502.11579, 보조정리 2.2(4).

[^6]: Rutgers 의 proper forcing 강의노트, 명제 2, https://sites.math.rutgers.edu/~bw501/proper_forcing.pdf

# 연관 문서

## 선수지식

- [반복 강제법](iterated-forcing.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #logic #foundations
