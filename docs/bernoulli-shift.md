# Bernoulli 이동

# 개요

**Bernoulli 이동(Bernoulli shift)** 은 동전이나 주사위를 서로 독립으로 끝없이 던진 기록에서, 기록 전체를 한 칸씩 당겨 다음 결과를 맨 앞에 놓는 변환이다. 공정한 동전을 던진 기록과 공정한 주사위를 던진 기록이 있을 때, 한쪽 기록을 정해진 규칙으로 다른 쪽 기록으로 바꿔 적되 한 번 던지기가 한 번 던지기에 대응하게 할 수 있는지가 물음이다.

Bernoulli 이동은 이 물음을 측도를 보존하는 두 변환이 같은지의 문제로 적고, 한 번 던질 때 나오는 정보의 양 하나로 답한다.

# 직관

공정한 네 면 주사위의 눈 $0,1,2,3$ 을 길이 $2$ 인 이진 문자열 $00,01,10,11$ 로 적으면, 주사위 기록 하나가 공정한 동전 기록 하나로 바뀌고 반대로도 바뀐다. 각 숫자가 확률 $1/2$ 씩 독립이므로 확률도 지켜진다. 그런데 이 규칙에서는 주사위를 한 번 던지는 것이 동전을 두 번 던지는 것에 대응한다.

한 번이 한 번에 대응하는 규칙은 없다. 주사위 한 번은 네 가지 가운데 하나를 고르므로 $\log 4$ 의 정보를 내고, 동전 한 번은 $\log 2$ 를 낸다. 앞의 $n$ 번을 알면 주사위 쪽은 $4^n$ 가지, 동전 쪽은 $2^n$ 가지 가운데 하나를 아는 것이어서 두 기록이 내는 정보의 속도가 다르다.

이번에는 공정한 네 면 주사위와, 확률이 $1/2, 1/8, 1/8, 1/8, 1/8$ 인 다섯 면 주사위를 견준다. 정보의 양은 각각 다음 값이다.

$$
\begin{gathered}
\log 4=2\log 2\cr
\frac12\log 2+4\cdot\frac18\log 8=\frac12\log 2+\frac32\log 2=2\log 2
\end{gathered}
$$

정보의 속도가 같다. 이때는 한 번이 한 번에 대응하면서 확률을 지키는 바꿔 적기 규칙이 실제로 있고, Meshalkin 이 그 규칙을 구성했다[^1]. 정보의 속도가 같으면 언제나 그런 규칙이 있다는 것이 Ornstein 동형 정리다.

# 정의

## Bernoulli 이동

확률벡터 $p=(p_1,\dots,p_m)$ 와 글자 집합 $\mathcal A=\lbrace 1,\dots,m\rbrace$ 을 둔다. $X=\mathcal A^{\mathbb Z}$ 는 정수 $k$ 로 번호를 매긴 글자의 열 $x=(x_k)$ 의 집합이다. $X$ 위의 측도 $\mu_p$ 는 각 좌표가 독립으로 확률 $p_i$ 에 따라 $i$ 인 [곱측도](product-measure.md)다. 유한 개의 좌표를 정한 원기둥 집합(cylinder set)의 측도는 다음 값이다.

$$
\mu_p\big(\lbrace x: x_j=a_j\thinspace (j=0,\dots,n-1)\rbrace\big)=p_{a_0}p_{a_1}\cdots p_{a_{n-1}}
$$

이동 $\sigma:X\to X$ 는 $\sigma x$ 의 $k$ 번째 좌표가 $x_{k+1}$ 이 되게 하는 변환이다. $(X,\mu_p,\sigma)$ 를 **Bernoulli 이동** $\mathrm{Ber}(p_1,\dots,p_m)$ 이라 한다. 직관 절의 공정한 네 면 주사위가 $\mathrm{Ber}(1/4,1/4,1/4,1/4)$ 다.

$\mathbb Z$ 대신 $\mathbb N$ 으로 번호를 매긴 열에서 같은 식을 쓰면 한쪽 Bernoulli 이동(one-sided Bernoulli shift)이 된다. 맨 앞 글자가 버려지므로 역사상이 없다.

## 측도론적 동형

확률공간 위의 측도보존변환 $(X,\mu,T)$ 와 $(Y,\nu,S)$ 가 있다. 측도가 $1$ 인 불변 부분집합 사이의 가측 전단사 $\varphi$ 가 $\nu(\varphi(A))=\mu(A)$ 와 $\varphi\circ T=S\circ\varphi$ 를 만족하면 두 변환이 **측도론적으로 동형(measure-theoretically isomorphic)** 이라 한다.

직관 절의 "한 번이 한 번에 대응하며 확률을 지키는 바꿔 적기 규칙" 이 이 $\varphi$ 다. 한쪽 $\mathrm{Ber}(1/2,1/2)$ 는 [혼합성](mixing.md) 문서의 두 배 사상과 동형이고, 열 $(x_1,x_2,\dots)$ 을 이진 전개 $0.x_1x_2\dots$ 로 보내는 것이 $\varphi$ 다. 양쪽 $\mathrm{Ber}(1/2,1/2)$ 는 [제빵사 사상](bakers-map.md)과 동형이다.

# 성질

## 측도 보존과 강혼합

$\sigma$ 는 $\mu_p$ 를 보존하고 강혼합(strong mixing)이다.

원기둥 집합의 역상은 같은 글자를 한 칸 뒤의 좌표에서 정한 원기둥 집합이므로 측도가 같다. 원기둥 집합 $A$, $B$ 가 정하는 좌표가 유한하므로, $n$ 이 충분히 크면 $A$ 와 $\sigma^{-n}B$ 가 정하는 좌표가 겹치지 않는다. 그런 $n$ 에서 독립성으로 $\mu_p(A\cap\sigma^{-n}B)=\mu_p(A)\mu_p(B)$ 가 정확히 성립한다. 일반 가측집합은 원기둥 집합으로 근사한다.

## 엔트로피

$\mathrm{Ber}(p_1,\dots,p_m)$ 의 [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)는 $i=1$ 부터 $m$ 까지 더한 다음 값이다.

$$
h(\sigma)=-\sum p_i\log p_i
$$

$x_0$ 의 값으로 가른 분할 $\mathcal P$ 가 생성분할이다. $\sigma^{-k}\mathcal P$ 들을 $k=0$ 부터 $n-1$ 까지 공통세분한 분할의 조각은 $x_0,\dots,x_{n-1}$ 을 정한 원기둥 집합이고, 독립성으로 그 엔트로피가 $\mathcal P$ 의 엔트로피의 $n$ 배다. 직관 절의 네 면 주사위, 동전, 다섯 면 주사위는 각각 $\log 4$, $\log 2$, $\log 4$ 다.

엔트로피는 동형으로 보존되므로 $\mathrm{Ber}(1/2,1/2)$ 와 $\mathrm{Ber}(1/4,1/4,1/4,1/4)$ 는 동형이 아니다.

## Ornstein 동형 정리

**Ornstein 동형 정리(Ornstein isomorphism theorem)** 에 따르면 엔트로피가 같은 두 Bernoulli 이동은 측도론적으로 동형이다[^2].

직관 절의 네 면 주사위와 다섯 면 주사위가 Meshalkin 이 손으로 만든 사례다. 엔트로피가 같기만 하면 확률벡터의 길이도 상관없다. 엔트로피가 $\log 2$ 인 $\mathrm{Ber}(1/2,1/2)$ 와, 엔트로피가 $\log 2$ 가 되게 고른 세 글자짜리 $\mathrm{Ber}(p_1,p_2,p_3)$ 도 동형이다.

이 정리는 양쪽 이동에 대한 것이다. 한쪽 Bernoulli 이동 두 개는 확률벡터가 순서만 다를 때만 동형이다.

## Bernoulli 인 변환

어떤 Bernoulli 이동과 동형인 변환을 Bernoulli 라 한다. 다음 변환들은 Bernoulli 다.

- 혼합하는 유한 상태 [Markov 연쇄](markov-chains.md)의 상태열 위의 이동.
- 에르고딕인 원환면 자기동형사상. Katznelson 이 증명했다[^3]. [Arnold 고양이 사상](arnold-cat-map.md)은 엔트로피 $\log\bigl((3+\sqrt5)/2\bigr)$ 의 Bernoulli 이동과 동형이다.
- 제빵사 사상. 정의 절에서 본 대로 양쪽 $\mathrm{Ber}(1/2,1/2)$ 와 동형이다.

강혼합이라고 Bernoulli 인 것은 아니다. Kolmogorov–Sinai 엔트로피 문서에 적은 대로, 엔트로피가 양수이면서 Bernoulli 가 아닌 [Kolmogorov 자동사상](k-automorphisms.md)이 있다.

## Sinai 인자 정리

측도보존변환 $(X,\mu,T)$ 에서 $(Y,\nu,S)$ 로 가는 가측사상 $\pi$ 가 $\nu(\pi^{-1}A)$ 를 $\nu(A)$ 로 지키고 $\pi\circ T=S\circ\pi$ 를 만족하면 $S$ 를 $T$ 의 인자(factor)라 한다. 전단사일 필요가 없다는 점이 동형과 다르다.

**Sinai 인자 정리(Sinai factor theorem)** 에 따르면 에르고딕 변환 $T$ 의 엔트로피가 $h\gt 0$ 이면, 엔트로피가 $h$ 이하인 모든 Bernoulli 이동이 $T$ 의 인자다.

# 활용

- [큰 수의 법칙](law-of-large-numbers.md). 독립 동일분포 확률변수 $X_k$ 의 열을 Bernoulli 이동의 점으로 보면 $X_k=f\circ\sigma^k$ 이고, 표본평균의 수렴이 [에르고딕 정리](ergodic-theorem.md)의 시간평균 수렴이 된다. 이동이 강혼합이므로 에르고딕이다.
- 동역학계의 분류. 변환이 Bernoulli 임을 보이면 Ornstein 정리로 그 변환은 엔트로피 하나로 분류가 끝난다. 원환면 자기동형사상과 Markov 연쇄를 이 방법으로 분류한다.
- 정보원의 모형. 기억 없는 정보원(memoryless source)은 Bernoulli 이동이고, $-p_i\log p_i$ 를 모두 더한 엔트로피가 [무손실 부호화 정리](source-coding.md)의 압축 한계다. Ornstein 정리는 엔트로피가 같은 두 기억 없는 정보원을, 걸음을 맞춰 확률을 지키며 서로 바꿔 쓸 수 있다는 진술이다.

[^1]: L. D. Meshalkin, "A case of isomorphism of Bernoulli schemes", Dokl. Akad. Nauk SSSR 128 (1959), 41–44.
[^2]: D. S. Ornstein, "Bernoulli shifts with the same entropy are isomorphic", Advances in Math. 4 (1970), 337–352.
[^3]: Y. Katznelson, "Ergodic automorphisms of Tⁿ are Bernoulli shifts", Israel J. Math. 10 (1971), 186–195.

# 연관 문서

## 선수지식

- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #probability #information_theory
