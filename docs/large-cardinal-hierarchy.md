# 큰 기수의 층

# 개요

**큰 기수의 층(large cardinal hierarchy)** 은 아주 큰 무한 기수가 존재한다는 공리들을, 어느 공리가 다른 공리의 무모순성을 증명하는지에 따라 세운 줄이다. 도달 불가능 기수가 둘 있으면 둘째 것 $\kappa_2$ 에 대한 $V_{\kappa_2}$ 가 "[ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice) 더하기 도달 불가능 기수 하나" 의 모형이 된다. 그래서 둘 있다는 가정은 하나 있다는 가정의 무모순성을 증명하고, 그만큼 세다. 이렇게 한 공리 아래에서 다른 공리의 모형을 만들어 세기를 비교하고, 그 비교로 [큰 기수](large-cardinals.md) 공리들이 한 줄로 놓인다.

# 직관

도달 불가능 기수 $\kappa_1\lt\kappa_2$ 가 있다고 하자. $V_{\kappa_2}$ 는 ZFC 의 모형이고 $\kappa_1$ 은 그 안에서도 도달 불가능이므로, $V_{\kappa_2}$ 는 ZFC 더하기 "도달 불가능 기수가 있다" 의 모형이다. 그러므로 도달 불가능 기수가 둘 있다는 가정은 하나 있다는 이론의 무모순성을 증명한다. [Gödel 의 제2불완전성 정리](godel-incompleteness.md)에 따라, 하나 있다는 이론이 무모순이면 그 이론은 자기 무모순성을 증명하지 못한다. 그래서 둘 있다는 가정이 하나 있다는 가정보다 세다.

세기를 더 올리는 요구는 두 가지다. 하나는 $\kappa$ 아래에 도달 불가능 기수가 많다고 요구하는 것이고, 많다는 것을 정상집합으로 재면 Mahlo 기수(Mahlo cardinal)가 나온다. 다른 하나는 $\kappa$ 를 임계점으로 하는 기본 매장 $j\colon V\to M$ 이 있다고 요구하고 $M$ 이 $V$ 를 얼마나 담는지로 재는 것이다. 측도 가능 기수(measurable cardinal)는 그런 매장이 있다는 것만 요구한다. 강기수(strong cardinal)는 각 $V_\gamma$ 가 $M$ 에 들어 있는 매장을, 초콤팩트 기수(supercompact cardinal)는 $M$ 의 원소로 된 길이 $\lambda$ 의 열이 모두 $M$ 에 드는 매장을 각 $\gamma$, $\lambda$ 마다 요구한다.

# 정의

## 닫힌 비유계 집합과 정상집합

정칙 비가산 기수 $\kappa$ 와 $C\subseteq\kappa$ 를 둔다. $\kappa$ 미만의 극한 서수 $\alpha$ 에 대해 $C\cap\alpha$ 가 $\alpha$ 에 공종이면 항상 $\alpha\in C$ 일 때 $C$ 가 **닫혀 있다(closed)** 고 한다. $C$ 가 $\kappa$ 에 공종이면 **비유계(unbounded)** 다. 닫히고 비유계인 집합 전체와 만나는 $S\subseteq\kappa$ 를 **정상집합(stationary set)** 이라 한다.

$\kappa=\omega_1$ 에서 극한 서수 전체는 닫히고 비유계다. 극한 서수의 극한은 극한 서수이고, 어떤 가산 서수 $\beta$ 보다도 큰 극한 서수 $\beta+\omega$ 가 있다. 닫히고 비유계인 두 집합의 교집합은 다시 닫히고 비유계이므로, 닫히고 비유계인 집합은 정상집합이다.

정상집합이 닫히고 비유계일 필요는 없다. $\kappa=\omega_2$ 에서 공종도가 $\omega$ 인 서수 전체 $S$ 를 보자. 닫히고 비유계인 $C$ 의 원소를 크기순으로 $\omega$ 개 잡은 열의 상한은 $C$ 에 들고 공종도가 $\omega$ 이므로 $S\cap C\ne\varnothing$ 이다. 같은 논법을 길이 $\omega_1$ 의 열에 쓰면 공종도가 $\omega_1$ 인 서수 전체도 정상집합이어서, 그 집합과 서로소인 $S$ 는 닫히고 비유계인 집합을 품지 못한다.

## Mahlo 기수

도달 불가능 기수 $\kappa$ 에 대해, $\kappa$ 미만의 도달 불가능 기수 전체가 $\kappa$ 에서 정상집합이면 $\kappa$ 를 **Mahlo 기수(Mahlo cardinal)** 라 한다. 정상집합은 비유계이므로 Mahlo 기수 아래에는 도달 불가능 기수가 $\kappa$ 개 있다. 정상집합이라는 조건은 이보다 강해서, $\kappa$ 미만 도달 불가능 기수들의 극한점 전체처럼 닫히고 비유계인 집합도 도달 불가능 기수를 원소로 품어야 한다.

## 약콤팩트 기수와 Ramsey 기수

$\kappa\to(\kappa)^n\_2$ 는 $\kappa$ 의 $n$ 원소 부분집합을 두 색으로 칠할 때 크기 $\kappa$ 의 동색 부분집합이 있다는 명제다. 동색이란 그 부분집합의 $n$ 원소 부분집합이 모두 같은 색이라는 뜻이다. 비가산 기수 $\kappa$ 가 $\kappa\to(\kappa)^2\_2$ 를 만족하면 **약콤팩트 기수(weakly compact cardinal)** 라 한다. $\omega\to(\omega)^2\_2$ 는 [Ramsey 이론](ramsey-theory.md)의 무한 Ramsey 정리(infinite Ramsey theorem)이고 참이지만, $\omega$ 는 비가산이 아니므로 약콤팩트 기수가 아니다.

$\kappa\to(\kappa)^{\lt \omega}\_2$ 는 크기마다 따로 주어진 칠하기에 대해 모든 크기에서 동색인 크기 $\kappa$ 의 부분집합이 있다는 명제다. 비가산 기수 $\kappa$ 가 이를 만족하면 **Ramsey 기수(Ramsey cardinal)** 라 한다.

## 강기수

서수 $\gamma$ 에 대해, 기본 매장 $j\colon V\to M$ 이 있어 $\mathrm{crit}(j)=\kappa$ 이고 $V_\gamma\subseteq M$ 이면 $\kappa$ 가 $\gamma$-강($\gamma$-strong)이라 한다. 여기서 $\mathrm{crit}(j)$ 는 $j$ 의 임계점(critical point), 곧 $j(\alpha)\ne\alpha$ 인 가장 작은 서수다. 모든 서수 $\gamma$ 에서 $\gamma$-강인 기수를 **강기수(strong cardinal)** 라 한다.

## 초콤팩트 기수

모든 $\lambda\ge\kappa$ 에 대해 기본 매장 $j\colon V\to M$ 이 있어 $\mathrm{crit}(j)=\kappa$ , $j(\kappa)\gt \lambda$ 이고, $M$ 의 원소로 된 길이 $\lambda$ 의 열이 모두 $M$ 의 원소이면 $\kappa$ 를 **초콤팩트 기수(supercompact cardinal)** 라 한다. 이 마지막 조건을 ${}^\lambda M\subseteq M$ 으로 쓴다.

## Woodin 기수

$A\subseteq V_\kappa$ 와 서수 $\gamma$ 를 둔다. 기본 매장 $j\colon V\to M$ 이 있어 $\mathrm{crit}(j)=\lambda$ , $\gamma\lt j(\lambda)$ , $V_\gamma\subseteq M$ , $j(A)\cap V_\gamma=A\cap V_\gamma$ 이면 $\lambda$ 가 $A$ 에 대해 $\gamma$-강이라 한다.

도달 불가능 기수 $\kappa$ 가 **Woodin 기수(Woodin cardinal)** 라는 것은 모든 $A\subseteq V_\kappa$ 에 대해 어떤 $\lambda\lt \kappa$ 가 모든 $\gamma\lt \kappa$ 에서 $A$ 에 대해 $\gamma$-강이라는 것이다. 강기수의 조건을 $V_\kappa$ 의 부분집합 하나하나에 상대화하고, 그 조건을 만족하는 $\lambda$ 를 $\kappa$ 아래에서 찾도록 바꾼 꼴이다.

# 성질

## 반사 층 사이의 함의

측도 가능이면 Ramsey 이고, Ramsey 이면 약콤팩트이고, 약콤팩트이면 Mahlo 이고, Mahlo 이면 도달 불가능이다.

마지막 함의는 정의에 들어 있다.

약콤팩트에서 Mahlo 는 반사로 보인다. 약콤팩트 기수는 $\mathbf\Pi^1\_1$ 반사 성질을 갖는다. 곧 $U\subseteq V_\kappa$ 를 매개변수로 한 $\mathbf\Pi^1\_1$ 논리식 $\varphi$ 에 대해 $(V_\kappa,\in,U)\models\varphi$ 이면 어떤 $\alpha\lt \kappa$ 에서 $(V_\alpha,\in,U\cap V_\alpha)\models\varphi$ 다. 닫히고 비유계인 $C\subseteq\kappa$ 가 도달 불가능 기수를 하나도 담지 않는다고 하자. $\kappa$ 가 정칙이고 강극한이며 $C$ 가 비유계라는 명제는 $(V_\kappa,\in,C)$ 위의 $\mathbf\Pi^1\_1$ 논리식이다. 반사로 얻은 $\alpha$ 는 정칙이고 강극한이며 비가산이므로 도달 불가능이고, $C\cap\alpha$ 가 $\alpha$ 에서 비유계이므로 $C$ 가 닫힌 데서 $\alpha\in C$ 다. 이는 $C$ 의 가정에 어긋난다.

Ramsey 에서 약콤팩트는 $n=2$ 로 특수화한 것이다. 측도 가능에서 Ramsey 는 정규 초필터(normal ultrafilter), 곧 대각 교집합에 닫힌 $\kappa$ 완비 초필터로 각 크기의 칠하기를 차례로 줄여 동색 집합을 만든다[^1].

## 매장 층 사이의 함의

초콤팩트이면 강기수이고, 강기수이면 측도 가능이다.

서수 $\gamma$ 가 주어지면 $\lambda=\vert V_\gamma\vert$ 로 두고 초콤팩트성의 매장 $j$ 를 잡는다. ${}^\lambda M\subseteq M$ 이므로 $V_\gamma$ 의 원소를 길이 $\lambda$ 의 열로 늘어놓은 것이 $M$ 에 들고, 계수에 대한 귀납으로 $V_\gamma\subseteq M$ 이 나온다. 그래서 $\kappa$ 는 $\gamma$-강이다. 임계점이 $\kappa$ 인 매장 $j$ 가 있으면 $\kappa\in j(X)$ 인 $X\subseteq\kappa$ 를 모은 것이 $\kappa$ 완비 비주요 초필터가 되어 $\kappa$ 가 측도 가능이다.

초콤팩트 기수는 Woodin 기수다. 증명은 Jech 의 연습문제 34.1 이다[^2].

## Woodin 기수와 측도 가능성

Woodin 기수는 Mahlo 다. 가장 작은 Woodin 기수는 약콤팩트가 아니고, 따라서 측도 가능이 아니다[^2].

Jech 의 보조정리 34.2 에 따르면, Woodin 기수는 함수 $f\colon\kappa\to\kappa$ 마다 $f\lbrack\lambda\rbrack\subseteq\lambda$ 인 $\lambda\lt \kappa$ 와 $\mathrm{crit}(j)=\lambda$ , $V_{j(f)(\lambda)}\subseteq M$ 인 기본 매장 $j\colon V\to M$ 이 있는 기수로도 특성화된다[^2]. 이런 매장은 $V_\kappa$ 안의 extender 라는 대상으로 정해지므로, 특성화 전체를 $V_\kappa$ 에 관한 조건으로 쓸 수 있다. $C\subseteq\kappa$ 를 닫힌 비유계 집합이라 하고 $f(\alpha)=\min(C\setminus(\alpha+1))$ 로 두면 그런 $\lambda$ 와 $j$ 가 있다. $\mathrm{crit}(j)=\lambda$ 인 기본 매장이 있으므로 $\lambda$ 는 측도 가능이고, $f\lbrack\lambda\rbrack\subseteq\lambda$ 에서 $C\cap\lambda$ 가 $\lambda$ 에 공종이므로 $C$ 가 닫힌 데서 $\lambda\in C$ 가 나온다. 측도 가능 기수 전체가 $\kappa$ 의 닫힌 비유계 집합과 모두 만나 정상집합이고, 측도 가능 기수는 도달 불가능이므로 $\kappa$ 는 Mahlo 다.

$\kappa$ 가 Woodin 이라는 조건은 $V_\kappa$ 의 부분집합에 대한 전칭 양화 하나와 $V_\kappa$ 안의 1계 조건으로 쓰이므로 $V_\kappa$ 위의 $\mathbf\Pi^1\_1$ 논리식이다. 약콤팩트성은 $\mathbf\Pi^1\_1$ 논리식의 반사와 동치여서, $\kappa$ 가 Woodin 이고 약콤팩트이면 어떤 $\alpha\lt \kappa$ 의 $V_\alpha$ 가 같은 논리식을 만족하고 그 $\alpha$ 가 Woodin 기수다. 그러면 $\kappa$ 는 가장 작은 Woodin 기수가 아니다. 측도 가능이면 약콤팩트이므로 가장 작은 Woodin 기수는 측도 가능도 아니다. Woodin 기수의 존재는 측도 가능 기수의 존재보다 무모순성 강도가 세지만, 이처럼 Woodin 기수 자신이 측도 가능일 필요는 없다.

## 구성가능 우주와의 양립

약콤팩트 기수 $\kappa$ 는 [구성가능 우주](constructible-universe.md) $L$ 에서도 약콤팩트이고, Ramsey 기수가 존재하면 $V\neq L$ 이다[^3].

Silver 의 정리로, Ramsey 기수가 있으면 $0^\sharp$ 이 존재한다. $0^\sharp$ 이 존재하면 $V$ 의 비가산 기수는 모두 $L$ 에서 도달 불가능이고, 특히 $V\neq L$ 이다[^7].

## 무모순성 강도의 순서

알려진 큰 기수 공리는 도달 불가능, Mahlo, 약콤팩트, Ramsey, 측도 가능, 강기수, Woodin, 초콤팩트 순으로 줄 세워져 있다[^4]. 센 쪽을 가정하면 약한 쪽을 가정한 체계의 무모순성이 증명되고, 약한 쪽이 무모순이면 거꾸로는 증명되지 않는다.

# 활용

- 결정성의 가정: [결정성](determinacy.md)을 큰 기수에서 얻는 정리의 가정이 이 층의 이름으로 적힌다. Woodin 기수가 $n$ 개 있고 그 위에 측도 가능 기수가 있으면 $\mathbf\Pi^1\_{n+1}$ 집합이 결정되고, Woodin 기수가 무한히 많으면 사영집합 전체가 결정된다[^5].
- 무모순성 강도(consistency strength)의 순서: 큰 기수의 무모순성 강도 순서의 각 단계가 이 층들이다. 명제 $\varphi$ 의 강도를 재려면 $\varphi$ 의 모형을 만드는 데 필요한 층과 $\varphi$ 에서 되얻는 층을 양쪽에서 좁힌다.
- 특이 기수 가설(singular cardinals hypothesis)의 독립성: 특이 기수 가설은 특이 강극한 기수 $\kappa$ 마다 $2^\kappa=\kappa^+$ 라는 명제다. Magidor 는 초콤팩트 기수에서 출발한 강제법으로 이 가설이 깨지는 모형을 얻었다[^6]. Gitik 은 가설이 깨지는 데 필요한 무모순성 강도가 Mitchell 차수 $o(\kappa)=\kappa^{++}$ 인 측도 가능 기수와 같음을 보여, 초콤팩트성보다 훨씬 약한 가정으로 충분함을 밝혔다[^8].

[^1]: F. Rowbottom, *Some strong axioms of infinity incompatible with the axiom of constructibility*, Annals of Mathematical Logic **3** (1971), 1–44.
[^2]: T. Jech, *Set Theory*, 3판, Springer, 2003, 34 장. 보조정리 34.2 가 Woodin 기수를 특성화하고, 그 조건이 Vδ 위의 Π¹₁ 논리식이므로 가장 작은 Woodin 기수가 약콤팩트가 아님을 적는다. 연습문제 34.1 이 초콤팩트 기수가 Woodin 기수임을 묻는다.
[^3]: A. Kanamori, *The Higher Infinite*, 2판, Springer, 2003, 7 절(약콤팩트성의 분할 특성화), 8 절(Rowbottom 의 L 에 관한 결과), 9 절(0♯).
[^4]: A. Kanamori, *The Higher Infinite*, 2판, Springer, 2003, 32 절의 도표. 이 책은 알려진 공리들을 이 순서로 배열하고 각 층의 무모순성 강도를 비교한다.
[^5]: D. A. Martin, J. R. Steel, *A proof of projective determinacy*, Journal of the American Mathematical Society **2** (1989), 71–125.
[^6]: M. Magidor, *On the singular cardinals problem I*, Israel Journal of Mathematics **28** (1977), 1–31.
[^7]: T. Jech, *Set Theory*, 3판, Springer, 2003, 18 장 정리 18.1, 따름정리 18.3.
[^8]: M. Gitik, Annals of Pure and Applied Logic **51** (1991), 215–240.

# 연관 문서

## 선수지식

- [큰 기수](large-cardinals.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #logic #foundations
