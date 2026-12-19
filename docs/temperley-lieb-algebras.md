# Temperley–Lieb 대수

# 개요

**Temperley–Lieb 대수(Temperley–Lieb algebra)** $TL_k(\delta)$ 는 교차하지 않는 짝짓기 도형이 만드는 대수다. $\mathrm{SL}(2)$ 가 $\mathbb C^2\otimes\mathbb C^2$ 에 작용할 때 그 작용과 교환하는 [선형사상](linear-maps.md)은 네 점을 둘씩 짝짓는 도형으로 적히는데, 도형은 $3$ 개이고 그런 사상의 공간은 $2$ 차원이라 도형 하나가 남는다. 선이 교차하는 도형을 버리면 남는 도형이 정확히 기저가 되고, 그 도형들의 곱셈 규칙이 Temperley–Lieb 대수다.

# 직관

$\mathrm{SL}(2)$ 가 $V=\mathbb C^2$ 에 작용할 때 $\mathop{\mathrm{End}}\nolimits_{\mathrm{SL}(2)}(V^{\otimes k})$ 를 도형으로 적는다. $V$ 에는 반대칭 형식 $\omega$ 가 있어 $V\cong V^\ast$ 이므로 위쪽 첨자와 아래쪽 첨자를 구별하지 않고 [Brauer 대수](brauer-algebras.md)처럼 $2k$ 개 점의 짝짓기로 불변 사상을 적을 수 있다. 짝짓기 도형은 $(2k-1)!!$ 개다.

$k=2$ 에서 세어 보면 도형이 $3$ 개인데 $\mathop{\mathrm{End}}\nolimits_{\mathrm{SL}(2)}(V^{\otimes 2})$ 는 $V\otimes V\cong V_{(2)}\oplus V_{(0)}$ 에서 $2$ 차원이다. 하나가 남는다. 남는 것은 세 도형 가운데 선이 교차하는 도형이고, 교차 도형이 나머지 둘의 선형결합으로 적힌다. $\omega$ 는 다음 Plücker 항등식을 만족한다.

$$
\omega(a,b)\thinspace\omega(c,d)-\omega(a,c)\thinspace\omega(b,d)+\omega(a,d)\thinspace\omega(b,c)=0
$$

세 항이 세 도형이고, 이 한 줄의 관계가 교차를 교차 없는 두 도형으로 바꾼다.

교차를 전부 풀어 쓸 수 있으므로 교차하지 않는 도형만 남겨도 같은 공간을 생성한다. 교차하지 않는 $2k$ 점의 짝짓기는 $C_k$ 개이고, $k=2$ 에서 $C_2=2$ 가 위 차원과 맞는다. 도형을 쌓을 때 생기는 닫힌 고리는 $\dim V=2$ 를 곱해 치우므로 매개변수 $\delta$ 가 $2$ 로 특수화된 것이 이 경우다.

같은 대수를 대칭군 쪽에서도 얻는다. $S_k$ 는 $V^{\otimes k}$ 의 텐서 인자를 바꿔 작용하고, [Schur–Weyl 쌍대성](schur-weyl-duality.md)에 따라 이 작용이 $\mathop{\mathrm{End}}\nolimits_{\mathrm{SL}(2)}(V^{\otimes k})$ 를 생성한다. $\dim V=2$ 라서 인자 셋의 반대칭 텐서는 $0$ 이고, $S_3$ 의 반대칭화 원소, 곧 $\mathrm{sgn}(w)\thinspace w$ 를 모든 $w\in S_3$ 에 대해 더한 원소가 $0$ 으로 작용한다. 군대수 대신 매개변수 $q$ 가 들어간 [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)에서 같은 원소로 나눈 것이 $TL_k(\delta)$ 다.

# 정의

## 평면 도형

위줄에 $1,\dots,k$, 아래줄에 $1',\dots,k'$ 를 놓고 $2k$ 개 점을 둘씩 짝지어 선으로 잇는다. 선이 띠 안에서 서로 교차하지 않게 그릴 수 있는 짝짓기를 **평면 도형(planar diagram)** 이라 하고, 그런 짝짓기는 [Catalan 수](catalan-numbers.md) $C_k$ 개다.

$k=2$ 이면 평면 도형은 둘이다. 위아래를 곧게 잇는 항등 $1$ 과, 위의 두 점끼리와 아래의 두 점끼리 잇는 $e_1$ 이다. 엇갈려 잇는 도형은 선이 교차하므로 빠진다.

## 곱셈

도형 $d_1$ 을 $d_2$ 위에 쌓고 $d_1$ 의 아래줄과 $d_2$ 의 위줄을 같은 점으로 본다. 가운데 줄에서 양 끝이 모두 닫힌 고리가 $c$ 개 생기고 위아래에 평면 도형 $d_3$ 가 남으면, 곱을 다음 식으로 정의한다.

$$
d_1d_2=\delta^{c}\thinspace d_3
$$

이 곱을 준 평면 도형들의 일차결합 전체를 **Temperley–Lieb 대수** $TL_k(\delta)$ 라 한다. $\delta$ 는 가환환의 임의의 원소로 둘 수 있다.

$k=2$ 에서 $e_1$ 위에 $e_1$ 을 쌓으면 가운데에 닫힌 고리가 하나 생기므로 $e_1e_1=\delta e_1$ 이다.

## 생성원과 관계

$e_i$ 는 $i$ 와 $i+1$ 을 잇고 $i'$ 와 $(i+1)'$ 를 잇고 나머지 $j$ 는 $j'$ 와 수직으로 잇는 도형이다. 곱셈의 정의에서 다음 세 관계가 나온다.

$$
\begin{gathered}
e_i^2=\delta e_i\cr
e_ie_{i\pm 1}e_i=e_i\cr
e_ie_j=e_je_i
\end{gathered}
$$

셋째 관계는 $\vert i-j\vert\ge 2$ 일 때다. 첫 관계는 $e_i$ 를 두 번 쌓을 때 고리 하나가 생기는 것이고, 둘째는 $e_ie_{i+1}e_i$ 를 쌓으면 고리 없이 $e_i$ 가 돌아오는 것이다.

# 성질

## 생성원과 관계의 완전성

$TL_k(\delta)$ 는 $e_1,\dots,e_{k-1}$ 로 생성되고 위 세 관계가 완전한 관계계다. 그래서 $TL_k(\delta)$ 를 이 생성원과 관계로 정의해도 같은 $C_k$ 차원 대수가 나온다.

## Brauer 대수의 부분대수

평면 도형은 Brauer 도형 가운데 교차가 없는 것이므로 $TL_k(\delta)\subset B_k(\delta)$ 가 부분대수다. 곱셈 규칙이 양쪽에서 같은 식이고 평면 도형의 곱이 다시 평면 도형이라 닫힘이 성립한다. 차원은 $C_k$ 와 $(2k-1)!!$ 로 $k=3$ 에서 $5$ 와 $15$ 다.

## Iwahori–Hecke 대수의 몫

이 절의 $q$ 는 Iwahori–Hecke 대수의 매개변수이고, 뒤의 반단순성과 땋임군 절에서 쓰는 $q$ 의 제곱이다. $\mathcal H_q(S_k)$ 의 생성원을 $T_i=T_{(i\thinspace i+1)}$ 로 쓰고 다음 원소를 둔다.

$$
E_i=q^{-1/2}(q-T_i)
$$

이차 관계 $T_i^2=(q-1)T_i+q$ 에서 $(q-T_i)^2=(q+1)(q-T_i)$ 이므로 $E_i^2=(q^{1/2}+q^{-1/2})E_i$ 다. 이차 관계로 전개하면 다음 두 식이 나온다.

$$
\begin{gathered}
E_1E_2E_1-E_1=q^{-3/2}\thinspace Y\cr
Y=\sum(-1)^{\ell(w)}q^{3-\ell(w)}\thinspace T_w
\end{gathered}
$$

합은 $w\in S_3$ 에 걸친다. $T_1T_2T_1=T_2T_1T_2$ 이므로 $E_2E_1E_2-E_2$ 도 같은 $q^{-3/2}Y$ 다.

Jones 에 따르면 $\delta=q^{1/2}+q^{-1/2}$ 일 때 $e_i\mapsto E_i$ 가 동형 $TL_k(\delta)\cong\mathcal H_q(S_k)/\langle Y\rangle$ 를 준다[^4].

증명은 관계를 하나씩 맞추는 데서 시작한다. $E_i$ 는 $e_i^2=\delta e_i$ 와 떨어진 첨자의 교환 관계를 만족하고, $e_ie_{i\pm 1}e_i=e_i$ 가 성립할 필요충분조건은 위 계산으로 $Y=0$ 이다. 생성원과 관계의 완전성에 따라 몫이 $TL_k(\delta)$ 다.

$k=3$ 에서 확인한다. 각 $T_s$ 에 대해 $T_sY=YT_s=-Y$ 이므로 $\langle Y\rangle$ 는 $Y$ 하나로 펼쳐지는 $1$ 차원 이데알이고, 몫의 차원은 $3!-1=5=C_3$ 이다. $q=1$ 이면 $\delta=2$ 이고 $Y$ 는 직관 절의 반대칭화 원소다.

## 반단순성의 조건

Wenzl 에 따르면 $\delta\notin\lbrace 2\cos(\pi j/\ell):2\le\ell\le k,\thinspace 1\le j\lt \ell\rbrace$ 이면 $TL_k(\delta)$ 는 반단순이다[^1].

증명은 [Jones–Wenzl 멱등원](jones-wenzl-idempotents.md)을 세우는 데서 시작한다. $\delta=q+q^{-1}$ 로 두고 $\lbrack m\rbrack_q=(q^m-q^{-m})/(q-q^{-1})$ 이라 하자. $f_1=1$ 에서 출발해 다음 점화식으로 $f_2,f_3,\dots$ 을 세운다.

$$
f_{m+1}=f_m-\frac{{\lbrack m\rbrack}_q}{{\lbrack m+1\rbrack}_q}f_me_mf_m
$$

$\lbrack m+1\rbrack_q\ne 0$ 인 동안 점화식이 정의되고 $f_m$ 들이 기약 성분을 분리한다. $\lbrack \ell\rbrack_q=0$ 은 $q^2$ 가 $1$ 이 아닌 $\ell$ 제곱근인 경우, 곧 $\delta$ 가 $2\cos(\pi j/\ell)$ 꼴인 경우이고 여기서 분모가 사라져 멱등원이 끊긴다.

## 세포 구조

$TL_k(\delta)$ 는 [세포대수](cellular-algebras.md)다[^2]. 세포 가군 $W_{k,r}$ 은 아래줄로 내려가지 않는 선이 $r$ 개인 반쪽 도형들이 만들고 차원은 $\binom{k}{(k-r)/2}-\binom{k}{(k-r)/2-1}$ 이다. 반단순인 경우 세포 가군이 그대로 기약이고, 차원의 제곱을 $r$ 에 대해 더하면 $C_k$ 가 나온다.

## 땋임군의 표현

$\sigma_i\mapsto q^{1/2}-q^{-1/2}e_i$ 로 두면 [땋임군](braid-groups.md) $B_k$ 의 생성원이 $TL_k(\delta)$ 안에서 땋임 관계를 만족한다[^1]. $\delta=q+q^{-1}$ 에서 $\sigma_i$ 가 가역이고 다음 땋임 관계가 성립한다.

$$
\sigma_i\sigma_{i+1}\sigma_i=\sigma_{i+1}\sigma_i\sigma_{i+1}
$$

이 표현을 Jones 표현이라 한다. 땋임군에서 Iwahori–Hecke 대수로 가는 표현 $\sigma_i\mapsto T_i$ 를 앞 절의 몫으로 보낸 것과 상수배만 다르다.

# 활용

## Jones 다항식

[매듭 불변량](knot-invariants.md)의 [Jones 다항식](jones-polynomial.md)을 땋임 낱말의 Markov 대각합으로 계산한다[^1]. 매듭을 땋임으로 적고 Jones 표현으로 $TL_k(\delta)$ 의 원소를 얻은 뒤, 세포 구조가 주는 대각합을 취하면 Markov 이동에 불변인 값이 나온다. 평면 도형의 수가 $C_k$ 로 유한하므로 이 계산이 유한 차원 선형대수가 된다.

## SL₂ 불변 사상

$\mathop{\mathrm{End}}\nolimits_{\mathrm{SL}(2)}(V^{\otimes k})$ 의 기저가 평면 도형이고 $\delta=2$ 에서 $TL_k(2)$ 가 이 대수로 전사한다. $k$ 차 텐서의 불변 사상을 나열하는 문제의 답 목록이 교차하지 않는 짝짓기다. Jones–Wenzl 멱등원 $f_k$ 는 최고무게 성분 $V_{(k)}$ 위로 가는 사영이다.

## 격자 모형의 전달행렬

6-vertex 모형과 [Potts 모형](potts-model.md)의 전달행렬이 $TL_k(\delta)$ 안에서 적힌다[^3]. $\delta$ 는 Potts 모형의 상태 수 $Q$ 에 $\delta=\sqrt Q$ 로 대응하고, 전달행렬이 $e_i$ 들의 곱과 합으로 쓰이므로 모형의 분배함수가 대수의 표현론으로 계산된다.

## 분할 대수와 맺는 관계

[분할 대수](partition-algebras.md)에서 블록 크기를 $2$ 로 제한하고 교차를 금지한 것이 평면 도형이다. 분할 대수는 비평면 Potts 모형을 다루려고 Temperley–Lieb 대수의 제약을 푼 구성으로 나왔다[^3].

[^1]: 원논문은 H. N. V. Temperley, E. H. Lieb, *Relations between the percolation and colouring problem and other graph-theoretical problems associated with regular planar lattices*, Proc. Roy. Soc. London A **322** (1971), 251–280. 반단순성 조건과 Jones–Wenzl 멱등원은 H. Wenzl, *On sequences of projections*, C. R. Math. Rep. Acad. Sci. Canada **9** (1987), 5–9. Jones 표현과 Jones 다항식은 V. F. R. Jones, *A polynomial invariant for knots via von Neumann algebras*, Bull. Amer. Math. Soc. **12** (1985), 103–111.

[^2]: 세포대수 구조는 J. Graham, G. Lehrer, *Cellular algebras*, Invent. Math. **123** (1996), 1–34.

[^3]: 격자 모형과 분할 대수로 넓힌 구성은 P. Martin, *Temperley–Lieb algebras for nonplanar statistical mechanics — the partition algebra construction*, J. Knot Theory Ramifications **3** (1994), 51–82.

[^4]: Hecke 대수의 몫으로 보는 기술은 V. F. R. Jones, *Hecke algebra representations of braid groups and link polynomials*, Ann. of Math. **126** (1987), 335–388.

# 연관 문서

## 선수지식

- [Catalan 수](catalan-numbers.md)
- [Brauer 대수](brauer-algebras.md)
- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)

## 더 알아보기

- [Jones–Wenzl 멱등원](jones-wenzl-idempotents.md)
- [부분인자](subfactors.md)

#algebra #combinatorics #topology #group_theory
