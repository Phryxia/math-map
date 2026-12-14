# 순차 가격 게시

# 개요

**순차 가격 게시(sequential posted pricing)** 는 판매자가 손님을 정한 순서로 한 명씩 만나 손님마다 정한 가격을 제시하고, 처음 그 가격을 받아들인 손님에게 물건을 파는 판매 방법이다. 물건 하나를 손님 둘에게 팔 때 판매자의 수입을 가장 크게 하는 경매는 두 손님에게 입찰을 받아야 하지만, 온라인 상점은 손님이 올 때마다 가격을 보여 줄 뿐 입찰을 받지 않는다. 순차 가격 게시는 손님마다 가격을 잘 고르면 입찰 없이도 최적 경매 수입의 절반 이상을 얻는다는 것을 [예언자 부등식](prophet-inequality.md)으로 보장한다.

# 직관

물건 하나를 손님 둘에게 판다. 두 손님의 가치는 서로 독립이고 각각 $\lbrack 0,1\rbrack$ 위의 균등분포다. [수입 동등성 정리](revenue-equivalence-theorem.md)의 최적 경매는 유보 가격 $1/2$ 인 [Vickrey 경매](vickrey-auction.md)이고, 기대 수입은 $5/12\approx 0.417$ 이다.

입찰을 받지 않고, 첫 손님에게 가격 $p$ 를 보이고 거절하면 둘째 손님에게 가격 $q$ 를 보인다. 손님은 가치가 가격 이상이면 산다. 둘째 손님에게서 얻는 기대 수입은 $q(1-q)$ 이고 $q=1/2$ 에서 가장 큰 $1/4$ 이다.

첫 손님은 확률 $1-p$ 로 사고, 사지 않으면 판매자는 둘째 손님에게서 $1/4$ 을 기대한다. 기대 수입은 $p(1-p)+p/4$ 이고 $p=5/8$ 에서 가장 큰 $25/64\approx 0.391$ 이다. 첫 손님에게 더 높은 가격을 부르는 것은 거절당해도 둘째 손님이 남아 있기 때문이다.

이 수입은 최적 경매의 약 $0.94$ 배다. 손님이 많고 가치의 분포가 손님마다 달라도 가격을 잘 고르면 최적 경매의 일정 비율 이상을 얻는지가 이 문서의 물음이다.

# 정의

## 가치와 가상 가치

손님 $i=1,\dots,n$ 의 가치 $v_i$ 는 서로 독립이고, 분포함수 $F_i$ 와 밀도 $f_i$ 를 판매자가 안다. 손님 $i$ 의 **가상 가치(virtual value)** 는 다음과 같다.

$$
\varphi_i(v)=v-\frac{1-F_i(v)}{f_i(v)}
$$

$\varphi_i$ 가 증가함수이면 $F_i$ 를 **정칙(regular)** 이라 한다. 직관 절의 균등분포는 $\varphi_i(v)=2v-1$ 이므로 정칙이다.

진실하게 신고하는 것이 우월전략인 판매 방법의 기대 수입은 물건을 받는 손님의 가상 가치의 기댓값과 같다[^1]. 그래서 정칙인 분포에서 가장 큰 기대 수입은 다음과 같다.

$$
\mathrm{OPT}=\mathbb E\Bigl\lbrack\max_i\varphi_i(v_i)^+\Bigr\rbrack
$$

여기서 $x^+=\max\lbrace x,0\rbrace$ 이다. 직관 절에서 $\mathrm{OPT}=\mathbb E\lbrack(2\max(v_1,v_2)-1)^+\rbrack=5/12$ 다.

## 순차 가격 게시 메커니즘

순서 $1,\dots,n$ 과 가격 $p_1,\dots,p_n$ 을 정한다. 물건이 아직 남아 있으면 손님 $i$ 에게 $p_i$ 를 제시하고, $v_i\ge p_i$ 이면 손님이 $p_i$ 를 내고 물건을 받는다. 이 방법을 순차 가격 게시 메커니즘이라 한다.

손님은 제시된 가격에 살지만 정하므로 거짓으로 행동해 얻을 것이 없다. 직관 절은 $n=2$, $p_1=5/8$, $p_2=1/2$ 다.

모든 손님에게 같은 가격을 제시하는 경우를 **익명 가격(anonymous pricing)** 이라 한다.

# 성질

## 예언자 부등식에서 오는 절반

분포가 모두 정칙이면, 순서가 어떻든 가격을 잘 고른 순차 가격 게시의 기대 수입은 $\mathrm{OPT}/2$ 이상이다[^2].

$X_i=\varphi_i(v_i)^+$ 로 두면 $X_i$ 는 서로 독립이고 $\mathbb E\lbrack\max_iX_i\rbrack=\mathrm{OPT}$ 다. 예언자 부등식의 문턱 $T=\mathrm{OPT}/2$ 로 정한 규칙은 처음 $X_i\ge T$ 인 손님을 고르고, 그 기댓값은 $\mathrm{OPT}/2$ 이상이다. $\varphi_i$ 가 증가하므로 $X_i\ge T$ 는 $v_i\ge p_i$ 와 같고, 여기서 $p_i=\varphi_i^{-1}(T)$ 다.

그래서 가격 $p_i$ 를 게시하는 메커니즘은 문턱 규칙과 같은 손님에게 판다. 그 기대 수입은 판 손님의 가상 가치의 기댓값이므로 $\mathrm{OPT}/2$ 이상이다.

## 순서를 고르는 경우

판매자가 순서를 고를 수 있으면 비율이 $1-1/e\approx 0.632$ 로 올라간다[^2]. 손님 $i$ 에게 팔 확률을 $q_i$ 로 정한 사전 완화 문제를 쓴다. $R_i(q)$ 를 손님 $i$ 에게 확률 $q$ 로 팔 때의 가장 큰 수입이라 하면 다음이 성립한다.

$$
\mathrm{OPT}\le\max\Bigl\lbrace\sum_iR_i(q_i):\ \sum_iq_i\le 1\Bigr\rbrace
$$

최적의 $q_i$ 에서 $p_i=F_i^{-1}(1-q_i)$ 를 가격으로 두고 가격이 높은 손님부터 만나면 $R_i(q_i)$ 를 모두 더한 값의 $1-1/e$ 배 이상을 얻는다. Q. Yan 은 이 논증을 상관 격차(correlation gap)로 정리해, 고른 손님들이 [Matroid](matroids.md)의 독립집합이어야 하는 경우에도 같은 비율을 얻었다[^3].

## 익명 가격

모든 손님에게 같은 가격을 쓰면 비율이 더 떨어진다. 분포가 정칙이고 서로 달라도 되면, 익명 가격의 가장 큰 수입은 $\mathrm{OPT}/e$ 이상이고 상수 $e$ 는 더 줄일 수 없다[^4]. 직관 절에서 익명 가격 $p$ 의 수입은 $p(1-p^2)$ 이고 $p=1/\sqrt3$ 에서 약 $0.385$ 다.

# 활용

- 온라인 판매. 손님이 차례로 와서 보이는 가격에 살지만 정하는 상점에서, 손님의 종류별 가치 분포로 가격을 정하고 수입을 최적 경매와 비교한다.
- 여러 물건의 판매. 손님마다 원하는 물건이 여럿이고 하나만 사는 단위 수요 판매에서는 최적 메커니즘을 구하기 어렵다. S. Chawla, J. D. Hartline, D. L. Malec, B. Sivan 은 물건과 손님의 쌍마다 가격을 게시하는 방법으로 최적 수입의 상수 배를 얻었다[^2].
- 근사의 기준. 복잡한 경매의 수입을 직접 구하지 않고, 같은 상황의 순차 가격 게시가 얻는 수입과 비교해 상한과 하한을 정한다.
- 무작위 순서의 손님. 손님이 오는 순서를 판매자가 정할 수 없고 고르게 무작위이면, [예언자 비서 문제](prophet-secretary.md)의 문턱 분석이 같은 방식으로 쓰인다.

[^1]: R. B. Myerson, "Optimal auction design", *Mathematics of Operations Research* 6 (1981), 58–73.

[^2]: S. Chawla, J. D. Hartline, D. L. Malec, B. Sivan, "Multi-parameter mechanism design and sequential posted pricing", *Proceedings of the 42nd ACM Symposium on Theory of Computing* (2010), 311–320.

[^3]: Q. Yan, "Mechanism design via correlation gap", *Proceedings of the 22nd ACM-SIAM Symposium on Discrete Algorithms* (2011).

[^4]: S. Alaei, J. Hartline, R. Niazadeh, E. Pountourakis, Y. Yuan, "Optimal auctions vs. anonymous pricing", *Games and Economic Behavior* 118 (2019).

# 연관 문서

## 선수지식

- [예언자 부등식](prophet-inequality.md)
- [수입 동등성 정리](revenue-equivalence-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability #algorithms
