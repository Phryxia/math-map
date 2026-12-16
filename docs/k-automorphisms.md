# Kolmogorov 자동사상

# 개요

**Kolmogorov 자동사상(Kolmogorov automorphism, K-automorphism)** 은 먼 과거의 관측이 현재에 대해 아무것도 알려 주지 않는 가역 측도보존변환이다. 공정한 동전을 끝없이 던진 기록에서 백 번 전, 천 번 전의 결과를 알아도 지금 던질 결과는 여전히 반반이다. 이 성질을 변환의 말로 적은 것이 Kolmogorov 자동사상이고, 이 성질만으로 변환이 강혼합이며 엔트로피가 양수임이 나온다.

# 직관

[Bernoulli 이동](bernoulli-shift.md) $\mathrm{Ber}(1/2,1/2)$ 의 점은 정수 $k$ 로 번호를 매긴 동전 기록 $x=(x_k)$ 이다. 오늘까지의 기록 $x_k$ ($k\le 0$) 로 정해지는 사건들을 모아 $\mathcal P$ 라 한다. 하루가 지나 기록을 한 칸 당기면 내일까지의 기록이 오늘까지의 기록이 되므로, 알 수 있는 사건이 늘어난다.

반대로 과거로 갈수록 알 수 있는 사건은 줄어든다. $n$ 일 전까지의 기록으로 정해지는 사건을 모든 $n$ 에서 동시에 알 수 있으면, 그 사건은 아무리 먼 과거만 보아도 정해진다. [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md)에 따라 그런 사건은 확률이 $0$ 이나 $1$ 이다. 먼 과거는 현재에 대해 아무것도 알려 주지 않는다.

# 정의

확률공간 $(X,\mathcal B,\mu)$ 의 가역 측도보존변환 $T$ 가 다음 세 조건을 만족하는 부분 $\sigma$-대수 $\mathcal P$ 를 가지면 **Kolmogorov 자동사상** 이라 한다. 둘째 식의 생성과 셋째 식의 교집합은 $n\ge 0$ 인 모든 $n$ 에 걸친다.

$$
\begin{gathered}
\mathcal P\subset T^{-1}\mathcal P\cr
\bigvee T^{-n}\mathcal P=\mathcal B\cr
\bigcap T^{n}\mathcal P=\lbrace\varnothing,X\rbrace
\end{gathered}
$$

세 식의 등호와 포함은 측도 $0$ 인 집합을 무시하고 읽는다. 첫 식은 시간이 지나면 알 수 있는 것이 늘어난다는 것, 둘째 식은 충분히 기다리면 모든 사건을 알 수 있다는 것, 셋째 식은 먼 과거의 사건이 자명하다는 것이다.

직관 절의 동전 기록에서 $\mathcal P$ 는 $x_k$ ($k\le 0$) 가 생성하는 $\sigma$-대수다. $T^{-1}\mathcal P$ 는 $x_k$ ($k\le 1$) 가, $T^{n}\mathcal P$ 는 $x_k$ ($k\le -n$) 가 생성한다. 셋째 식은 Kolmogorov 0-1 법칙이다.

# 성질

## 위계

Bernoulli 이동은 Kolmogorov 자동사상이고, Kolmogorov 자동사상은 모든 차수로 혼합한다. 특히 강혼합(strong mixing)이다.

강혼합의 증명은 $A$ 를 먼 과거로 옮기는 데서 시작한다. $A\in T^{-m}\mathcal P$ 이면 $T^nA$ 는 먼 과거 $T^{n-m}\mathcal P$ 에 들어간다. 셋째 식으로 먼 과거에 대한 조건부 기댓값 $\mathbb E\lbrack\mathbf 1_B\mid T^{k}\mathcal P\rbrack$ 가 $k\to\infty$ 에서 상수 $\mu(B)$ 로 간다. 그래서 $\mu(T^nA\cap B)\to\mu(A)\mu(B)$ 이고, 왼쪽은 $\mu(A\cap T^{-n}B)$ 와 같다. 둘째 식으로 일반 $A$ 를 근사한다.

## 완전 양의 엔트로피

Rokhlin–Sinai 정리(Rokhlin–Sinai theorem)에 따르면 $T$ 가 Kolmogorov 자동사상인 것은 자명하지 않은 모든 유한 분할 $\mathcal Q$ 에서 $h(T,\mathcal Q)\gt 0$ 인 것과 동치다. 이 성질을 완전 양의 엔트로피(completely positive entropy)라 한다.

[Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)가 $0$ 인 변환에서는 과거의 관측이 미래를 결정한다. Kolmogorov 자동사상은 그 반대쪽 끝이어서, 어느 관측을 골라도 걸음마다 새 정보가 나온다.

## Bernoulli 가 아닌 Kolmogorov 자동사상

Ornstein 은 Bernoulli 이동과 동형이 아닌 Kolmogorov 자동사상을 만들었다[^1]. Bernoulli 이동은 엔트로피 하나로 분류할 수 있지만, Kolmogorov 자동사상은 엔트로피가 같아도 서로 동형이 아닐 수 있다. 위계의 첫 함의는 역이 성립하지 않는다.

# 활용

- 매끄러운 계의 혼돈 판정. 쌍곡 원환면 자기동형사상과 음의 곡률 곡면의 측지선 흐름의 시간 $1$ 사상이 Kolmogorov 자동사상임을 보이면, 강혼합과 양의 엔트로피가 함께 나온다. [Arnold 고양이 사상](arnold-cat-map.md)이 첫 예다.
- 정상 과정의 예측. 정상 확률과정에서 셋째 식은 무한히 먼 과거로 예측할 수 있는 성분이 없다는 조건이다. [Wold 분해](wold-decomposition.md)의 순수 비결정 성분에 해당한다.

[^1]: D. S. Ornstein, "An example of a Kolmogorov automorphism that is not a Bernoulli shift", Advances in Math. 10 (1973), 49–62.

# 연관 문서

## 선수지식

- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)
- [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #probability #information_theory
